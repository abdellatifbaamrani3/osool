import { NextResponse, after } from "next/server";
import { getContent } from "@/content";
import { CURRENCY } from "@/content/catalog";
import { findProduct } from "@/content/products";
import {
  maskPhoneLocal,
  normalizeMoroccanMobile,
  phoneForms,
  phoneError,
  validateName,
} from "@/lib/phone";
import {
  assertOrderAllowedByIp,
  isPhoneWhitelisted,
} from "@/lib/maxmind";
import { nextOrderNumber, saveOrder, type StoredOrder } from "@/lib/orders-store";
import { sendOrderToSheet } from "@/lib/sheets-webhook";
import { pickUpsell, upsellExpiresAt, upsellPriceFor } from "@/lib/upsell";
import { backendFetch } from "@/lib/backend-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Orders are stored in Arabic, whatever language the customer used.
const { products, ui } = getContent("ar");

type BodyLine = {
  slug: string;
  offer_qty: number;
  bundles: number;
};

type Body = {
  name?: string;
  phone?: string;
  lines?: BodyLine[];
  honeypot?: string;
  event_id?: string;
  upsell_accepted?: boolean;
  upsell_slug?: string;
  attribution?: Record<string, string>;
};

function forwardedHeaders(req: Request): Headers {
  const headers = new Headers({ "Content-Type": "application/json" });
  for (const name of [
    "user-agent",
    "cf-connecting-ip",
    "x-forwarded-for",
    "x-real-ip",
    "true-client-ip",
    "cookie",
  ]) {
    const value = req.headers.get(name);
    if (value) headers.set(name, value);
  }
  return headers;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json(
      { code: "bad_json", message_ar: "طلب غير صالح" },
      { status: 400 },
    );
  }

  if (body.honeypot) {
    return NextResponse.json(
      { code: "honeypot", message_ar: "طلب مرفوض" },
      { status: 422 },
    );
  }

  const nameErr = validateName(body.name ?? "");
  if (nameErr) {
    return NextResponse.json(
      { code: nameErr, message_ar: ui.errors[nameErr] },
      { status: 422 },
    );
  }

  const national = normalizeMoroccanMobile(body.phone ?? "");
  if (!national) {
    const phoneErr = phoneError(body.phone ?? "") ?? "phone_invalid";
    return NextResponse.json(
      { code: phoneErr, message_ar: ui.errors[phoneErr] },
      { status: 422 },
    );
  }

  // Whitelisted test phone (06 00 00 01 02) skips MaxMind geo/VPN gate in prod.
  if (!isPhoneWhitelisted(national)) {
    const geo = await assertOrderAllowedByIp(req.headers);
    if (!geo.ok) {
      return NextResponse.json(
        { code: geo.code, message_ar: geo.message_ar },
        { status: 403 },
      );
    }
  }

  const lines = body.lines ?? [];
  if (!Array.isArray(lines) || lines.length < 1 || lines.length > 10) {
    return NextResponse.json(
      { code: "invalid_lines", message_ar: "السلة خاوية ولا ما صالحاش" },
      { status: 422 },
    );
  }

  const items: StoredOrder["items"] = [];
  let subtotal = 0;

  for (const line of lines) {
    const product = findProduct(products, line.slug);
    if (!product) {
      return NextResponse.json(
        { code: "unknown_product", message_ar: "منتج غير موجود" },
        { status: 422 },
      );
    }
    const offer = product.offers.find((o) => o.qty === line.offer_qty);
    if (!offer) {
      return NextResponse.json(
        { code: "unknown_offer", message_ar: "العرض غير موجود" },
        { status: 422 },
      );
    }
    const bundles = Math.min(10, Math.max(1, Number(line.bundles) || 1));
    const lineTotal = offer.priceMad * bundles;
    subtotal += lineTotal;
    items.push({
      product_short_name_ar: product.shortName,
      offer_label_ar: `${offer.title} · ${offer.duration}`,
      bundles,
      total_units: offer.qty * bundles,
      line_total_sar: lineTotal,
      slug: product.slug,
    });
  }

  const phones = phoneForms(national);
  const id = crypto.randomUUID();
  const upsell = pickUpsell(items.map((i) => i.slug));
  const expires = upsellExpiresAt();
  let accepted = Boolean(body.upsell_accepted);

  if (accepted) {
    if (body.upsell_slug && body.upsell_slug !== upsell.slug) {
      accepted = false;
    } else {
      const product = findProduct(products, upsell.slug);
      if (product) {
        const lineTotal = upsellPriceFor(product);
        items.push({
          product_short_name_ar: product.shortName,
          offer_label_ar: ui.upsell.offerLabel,
          bundles: 1,
          total_units: 1,
          line_total_sar: lineTotal,
          slug: product.slug,
        });
        subtotal += lineTotal;
      } else {
        accepted = false;
      }
    }
  }
  const order: StoredOrder = {
    id,
    order_number: nextOrderNumber(),
    customer_name: (body.name ?? "").trim(),
    phone_national: phones.phone_national,
    phone_e164: phones.phone_e164,
    phone_local: phones.phone_local,
    subtotal_sar: subtotal,
    shipping_sar: 0,
    total_sar: subtotal,
    currency: CURRENCY,
    items,
    created_at: new Date().toISOString(),
    upsell_offer: upsell,
    upsell_expires_at: expires,
    upsell_accepted: accepted,
  };

  try {
    const backend = await backendFetch("/api/orders", {
      method: "POST",
      headers: forwardedHeaders(req),
      body: JSON.stringify(body),
    });
    if (backend.ok) {
      const payload = (await backend.json()) as { id: string; order_number: string };
      // Use the database id and number everywhere, so the thank-you page, the
      // sheet and the admin all refer to the same order.
      const saved = { ...order, id: payload.id, order_number: payload.order_number };
      saveOrder(saved);
      after(() => sendOrderToSheet(saved));
      return NextResponse.json(payload, {
        status: 201,
        headers: { "Cache-Control": "no-store" },
      });
    }
    console.error(`[orders] backend persistence failed: HTTP ${backend.status}`);
  } catch (err) {
    console.error("[orders] backend persistence unavailable; using local fallback", err);
  }

  saveOrder(order);

  // Runs after the response is sent, but the runtime guarantees it completes —
  // so the row (including any accepted upsell) always reaches Google Sheets.
  after(() => sendOrderToSheet(order));

  return NextResponse.json(
    {
      id: order.id,
      order_number: order.order_number,
      customer_name: order.customer_name,
      phone_masked: maskPhoneLocal(order.phone_national),
      phone_local: order.phone_local,
      subtotal_sar: order.subtotal_sar,
      shipping_sar: order.shipping_sar,
      total_sar: order.total_sar,
      currency: order.currency,
      event_id: body.event_id ?? id,
      items: order.items,
      upsell,
      upsell_expires_at: expires,
    },
    {
      status: 201,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
