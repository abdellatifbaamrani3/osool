"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, Check, Loader2, X } from "lucide-react";
import { CURRENCY } from "@/content/catalog";
import { findProduct } from "@/content/products";
import { useContent } from "@/lib/i18n/client";
import { dirFor, fmt } from "@/lib/i18n/config";
import { whatsappLink } from "@/lib/whatsapp";
import {
  formatPhoneDisplay,
  isValidMoroccanMobile,
  maskPhoneLocal,
  normalizeMoroccanMobile,
  phoneError,
  validateName,
  type ErrorCode,
} from "@/lib/phone";
import { pickUpsell, type UpsellOffer } from "@/lib/upsell";
import { firePurchase, getAttribution } from "@/lib/tracking";
import { useCart } from "@/store/cart";
import { Button } from "@/components/ui/Button";
import { LTR } from "@/components/ui/LTR";
import { UpsellModal } from "./UpsellModal";
import { isLaunchPath } from "@/lib/snapSafe";
import { usePathname } from "next/navigation";

export function CheckoutModal() {
  const { lang, ui, products } = useContent();
  const router = useRouter();
  const pathname = usePathname();
  const snapSafe = isLaunchPath(pathname);
  const {
    lines,
    isCheckoutOpen,
    closeCheckout,
    totalMad,
    clear,
  } = useCart();

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<ErrorCode | null>(null);
  const [showWhatsAppFallback, setShowWhatsAppFallback] = useState(false);
  const [upsellOffer, setUpsellOffer] = useState<UpsellOffer | null>(null);
  const openedAt = useMemo(
    () => (isCheckoutOpen ? Date.now() : 0),
    [isCheckoutOpen],
  );

  useEffect(() => {
    if (!isCheckoutOpen) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => nameRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !submitting && !upsellOffer) closeCheckout();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [isCheckoutOpen, closeCheckout, submitting, upsellOffer]);

  useEffect(() => {
    if (!isCheckoutOpen) {
      setName("");
      setPhone("");
      setNameTouched(false);
      setPhoneTouched(false);
      setHoneypot("");
      setFormError(null);
      setShowWhatsAppFallback(false);
      setSubmitting(false);
      setUpsellOffer(null);
    }
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const total = totalMad();
  const nameErr = validateName(name);
  const phoneDigitsOk = isValidMoroccanMobile(phone);
  const phoneErrMsg = phoneError(phone);
  const canSubmit = !nameErr && phoneDigitsOk && lines.length > 0 && !submitting;
  const waHref = whatsappLink(
    fmt(ui.checkout.whatsappPrefill, { name: name.trim(), phone }),
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setNameTouched(true);
    setPhoneTouched(true);
    setFormError(null);
    setShowWhatsAppFallback(false);

    if (nameErr) {
      nameRef.current?.focus();
      return;
    }
    if (!phoneDigitsOk) {
      phoneRef.current?.focus();
      return;
    }
    if (lines.length === 0) return;

    if (snapSafe) {
      void placeOrder(false);
      return;
    }

    setUpsellOffer(pickUpsell(lines.map((l) => l.slug)));
  }

  async function placeOrder(accepted: boolean) {
    setSubmitting(true);
    setFormError(null);
    setShowWhatsAppFallback(false);
    try {
      const eventId = crypto.randomUUID();
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": eventId,
        },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          lines: lines.map((l) => ({
            slug: l.slug,
            offer_qty: l.offerQty,
            bundles: l.bundles,
          })),
          upsell_accepted: accepted,
          upsell_slug: upsellOffer?.slug,
          honeypot,
          event_id: eventId,
          client_ts: new Date(openedAt).toISOString(),
          attribution: getAttribution(),
        }),
        signal: AbortSignal.timeout(20000),
      });

      const data = (await res.json()) as {
        id?: string;
        code?: string;
        event_id?: string;
        order_number?: string;
        total_sar?: number;
        currency?: string;
        items?: { slug?: string }[];
      };

      if (!res.ok || !data.id) {
        setFormError(
          data.code && data.code in ui.errors
            ? (data.code as ErrorCode)
            : "generic",
        );
        setShowWhatsAppFallback(true);
        setUpsellOffer(null);
        return;
      }

      firePurchase({
        eventId: data.event_id || eventId,
        value: data.total_sar ?? 0,
        currency: data.currency || CURRENCY,
        orderNumber: data.order_number,
        contentIds: (data.items ?? []).map((item) => item.slug).filter(Boolean) as string[],
      });

      try {
        const national = normalizeMoroccanMobile(phone);
        sessionStorage.setItem(
          `osool_order_${data.id}`,
          JSON.stringify({
            ...data,
            customer_name: name.trim(),
            created_at: new Date().toISOString(),
            phone_masked: national ? maskPhoneLocal(national) : undefined,
          }),
        );
      } catch {
        /* ignore */
      }

      clear();
      router.push(`/thank-you/${data.id}`);
    } catch {
      setFormError("network");
      setShowWhatsAppFallback(true);
      setUpsellOffer(null);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center lg:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-[rgba(16,26,23,.55)]"
        aria-label={ui.common.close}
        onClick={() => !submitting && closeCheckout()}
        data-cta="checkout-close"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        className="relative flex max-h-[100dvh] w-full max-w-[480px] flex-col overflow-hidden rounded-t-[var(--radius-xl)] bg-ivory shadow-[var(--shadow-lg)] lg:max-h-[90dvh] lg:rounded-[var(--radius-xl)]"
      >
        <button
          type="button"
          className="absolute end-3 top-3 z-10 inline-flex size-11 items-center justify-center rounded-[var(--radius-md)] text-brand-800 hover:bg-brand-50"
          aria-label={ui.common.close}
          onClick={() => !submitting && closeCheckout()}
          data-cta="checkout-close"
          disabled={submitting}
        >
          <X className="size-5" aria-hidden />
        </button>

        <form
          onSubmit={onSubmit}
          className="flex min-h-0 flex-1 flex-col"
          noValidate
        >
          <div className="flex-1 overflow-y-auto px-5 pb-4 pt-6 sm:px-7">
            <h2 id="checkout-title" className="pe-10 text-h2 text-brand-900">
              {ui.checkout.title}
            </h2>
            <p className="mt-2 text-body text-ink-soft">{ui.checkout.sub}</p>

            <div className="mt-5 rounded-[var(--radius-lg)] bg-white p-4 ring-1 ring-sand-200">
              <p className="text-body-sm font-medium text-brand-900">
                {ui.checkout.summary}
              </p>
              <ul className="mt-3 space-y-2">
                {lines.map((l) => {
                  const product = findProduct(products, l.slug);
                  const offer = product?.offers.find((o) => o.qty === l.offerQty);
                  return (
                  <li
                    key={l.key}
                    className="flex items-start justify-between gap-3 text-body-sm text-ink-soft"
                  >
                    <span>
                      {product?.shortName} · {offer?.title}
                      {l.bundles > 1 ? (
                        <>
                          {" "}
                          × <LTR>{l.bundles}</LTR>
                        </>
                      ) : null}
                    </span>
                    <span className="shrink-0 tabular-nums text-brand-900">
                      <LTR>{l.unitPriceMad * l.bundles}</LTR>
                    </span>
                  </li>
                  );
                })}
              </ul>
              <div className="mt-3 border-t border-sand-200 pt-3 text-body-sm">
                <div className="flex justify-between text-ink-soft">
                  <span>{ui.checkout.shipping}</span>
                  <span>{ui.checkout.free}</span>
                </div>
                <div className="mt-1 flex justify-between font-medium text-brand-900">
                  <span>{ui.cart.total}</span>
                  <span className="tabular-nums">
                    <LTR>{total}</LTR> {ui.common.currency}
                  </span>
                </div>
                <p className="mt-1 text-muted">{ui.footer.vat}</p>
              </div>
            </div>

            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="absolute start-[-9999px] h-0 w-0 opacity-0"
              aria-hidden
            />

            <div className="mt-5">
              <label
                htmlFor="co-name"
                className="mb-1.5 block text-body-sm font-medium text-brand-900"
              >
                {ui.checkout.nameLabel}
              </label>
              <input
                ref={nameRef}
                id="co-name"
                type="text"
                autoComplete="name"
                dir="auto"
                placeholder={ui.checkout.namePlaceholder}
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setNameTouched(true)}
                disabled={submitting}
                className={`h-[52px] w-full rounded-[var(--radius-md)] border bg-white px-4 text-base text-ink outline-none focus:border-brand-600 ${
                  nameTouched && nameErr ? "border-urgent" : "border-sand-200"
                }`}
              />
              {nameTouched && nameErr ? (
                <p
                  className="mt-1 flex items-center gap-1.5 text-body-sm text-urgent"
                  role="alert"
                >
                  <AlertCircle className="size-4 shrink-0" aria-hidden />
                  {ui.errors[nameErr]}
                </p>
              ) : null}
            </div>

            <div className="mt-4">
              <label
                htmlFor="co-phone"
                className="mb-1.5 block text-body-sm font-medium text-brand-900"
              >
                {ui.checkout.phoneLabel}
              </label>
              <div className="relative">
                <input
                  ref={phoneRef}
                  id="co-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  dir="ltr"
                  placeholder={ui.checkout.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(formatPhoneDisplay(e.target.value))}
                  onBlur={() => setPhoneTouched(true)}
                  disabled={submitting}
                  className={`h-[52px] w-full rounded-[var(--radius-md)] border bg-white px-4 text-base text-ink outline-none focus:border-brand-600 ${
                    phoneTouched && phoneErrMsg && !phoneDigitsOk
                      ? "border-urgent"
                      : phoneDigitsOk
                        ? "border-brand-600"
                        : "border-sand-200"
                  }`}
                  style={{ textAlign: dirFor(lang) === "rtl" ? "right" : "left" }}
                />
                {phoneDigitsOk ? (
                  <Check
                    className="pointer-events-none absolute end-3 top-1/2 size-5 -translate-y-1/2 text-brand-600"
                    aria-hidden
                  />
                ) : null}
              </div>
              <p className="mt-1 text-body-sm text-muted">
                {ui.checkout.phoneHelp}
              </p>
              {phoneTouched && phoneErrMsg && !phoneDigitsOk ? (
                <p
                  className="mt-1 flex items-center gap-1.5 text-body-sm text-urgent"
                  role="alert"
                  aria-live="polite"
                >
                  <AlertCircle className="size-4 shrink-0" aria-hidden />
                  {ui.errors[phoneErrMsg]}
                </p>
              ) : null}
            </div>

            {formError ? (
              <div
                className="mt-4 rounded-[var(--radius-md)] bg-urgent-bg px-3 py-2 text-body-sm text-urgent"
                role="alert"
              >
                <p>{ui.errors[formError]}</p>
                {showWhatsAppFallback ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block font-medium underline"
                    data-cta="checkout-whatsapp-fallback"
                  >
                    {ui.checkout.whatsappFallback}
                  </a>
                ) : null}
              </div>
            ) : null}

            <ul className="mt-5 space-y-2 text-body-sm text-ink-soft">
              <li className="flex gap-2">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-brand-600"
                  aria-hidden
                />
                {ui.checkout.guarantee1}
              </li>
              <li className="flex gap-2">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-brand-600"
                  aria-hidden
                />
                {ui.checkout.guarantee2}
              </li>
              <li className="flex gap-2">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-brand-600"
                  aria-hidden
                />
                {ui.checkout.guarantee3}
              </li>
            </ul>
          </div>

          <div className="shrink-0 border-t border-sand-200 bg-ivory px-5 pb-6 pt-4 sm:px-7">
            <Button
              type="submit"
              size="xl"
              fullWidth
              disabled={!canSubmit}
              aria-disabled={!canSubmit}
              data-cta="checkout-submit"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-5 animate-spin" aria-hidden />
                  {ui.checkout.submitting}
                </>
              ) : (
                ui.cta.checkoutSubmit
              )}
            </Button>

            <p className="mt-3 text-center text-body-sm text-muted">
              {ui.checkout.consent}{" "}
              <Link href="/terms" className="text-brand-700 underline">
                {ui.checkout.terms}
              </Link>{" "}
              {ui.checkout.and}{" "}
              <Link href="/privacy" className="text-brand-700 underline">
                {ui.checkout.privacy}
              </Link>
            </p>
          </div>
        </form>
      </div>

      {upsellOffer ? (
        <UpsellModal
          offer={upsellOffer}
          busy={submitting}
          onAccept={() => void placeOrder(true)}
          onDecline={() => void placeOrder(false)}
        />
      ) : null}
    </div>
  );
}
