"""Order persistence endpoints for checkout, thank-you, and upsell."""

from __future__ import annotations

import uuid
from datetime import datetime, timedelta, timezone
from typing import Any

from fastapi import APIRouter, BackgroundTasks, Depends, Request
from pydantic import BaseModel, Field
from sqlalchemy import select, text
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.errors import AppError
from app.database import get_db
from app.models.enums import ItemKind, OrderStatus, PaymentMethod
from app.models.order import Order, OrderItem
from app.models.product import Offer, Product
from app.services.capi.dispatcher import send_purchase
from app.services.ip_intel import check_ip

router = APIRouter(prefix="/api", tags=["orders"])

UPSELL_DISCOUNT = 0.2
UPSELL_VALIDITY_MINUTES = 30


class OrderLineIn(BaseModel):
    slug: str
    offer_qty: int = Field(ge=1)
    bundles: int = Field(default=1, ge=1, le=10)


class OrderIn(BaseModel):
    name: str
    phone: str
    lines: list[OrderLineIn]
    event_id: str | None = None
    upsell_accepted: bool = False
    upsell_slug: str | None = None
    attribution: dict[str, Any] = Field(default_factory=dict)


def _cookie(header: str | None, name: str) -> str | None:
    if not header:
        return None
    prefix = name + "="
    for part in header.split(";"):
        item = part.strip()
        if item.startswith(prefix):
            value = item[len(prefix) :].strip()
            return value or None
    return None


def _attribution(payload: OrderIn, request: Request) -> dict[str, Any]:
    cookie = request.headers.get("cookie")
    incoming = {k: v for k, v in payload.attribution.items() if v}
    incoming.setdefault("fbp", _cookie(cookie, "_fbp"))
    incoming.setdefault("fbc", _cookie(cookie, "_fbc"))
    incoming.setdefault("ttp", _cookie(cookie, "_ttp"))
    incoming.setdefault("sc_cookie1", _cookie(cookie, "_scid"))
    return {k: v for k, v in incoming.items() if v}


def _normalize_moroccan_mobile(raw: str) -> tuple[str, str]:
    digits = "".join(ch for ch in raw if ch.isdigit())
    if digits.startswith("00212"):
        digits = digits[5:]
    elif digits.startswith("212"):
        digits = digits[3:]
    if digits.startswith("0"):
        digits = digits[1:]
    if len(digits) != 9 or digits[0] not in "67":
        raise AppError(status_code=422, code="invalid_phone", message_ar="تأكد من الرقم — خاص يكون رقم مغربي كيبدا بـ 06 ولا 07")
    return digits, f"212{digits}"


async def _order_number(db: AsyncSession) -> str:
    seq = await db.scalar(text("SELECT nextval('order_number_seq')"))
    return f"osool-{seq}"


def _single_price(product: Product) -> int:
    for offer in product.offers:
        if offer.qty == 1 and offer.is_active:
            return offer.price_sar
    return product.base_price_sar


def _upsell_price(product: Product) -> int:
    return round((_single_price(product) * (1 - UPSELL_DISCOUNT)) / 10) * 10 - 1


def _pick_upsell(products_by_slug: dict[str, Product], order_slugs: list[str]) -> Product:
    serum = "redensyl-biotin-hair-serum"
    drops = "iron-bisglycinate-drops"
    amp = "pdrn-scalp-ampoule"
    chosen = amp
    has = set(order_slugs).__contains__
    if has(serum) and has(drops) and has(amp):
        chosen = serum
    elif has(serum) and not has(drops) and not has(amp):
        chosen = amp
    elif has(drops) and not has(serum) and not has(amp):
        chosen = serum
    elif has(amp) and not has(serum) and not has(drops):
        chosen = serum
    elif has(serum) and has(drops) and not has(amp):
        chosen = amp
    elif has(serum) and has(amp) and not has(drops):
        chosen = drops
    elif has(drops) and has(amp) and not has(serum):
        chosen = serum
    return products_by_slug.get(chosen) or next(iter(products_by_slug.values()))


def _upsell_out(product: Product) -> dict[str, Any]:
    compare_at = _single_price(product)
    price = _upsell_price(product)
    return {
        "slug": product.slug,
        "short_name": product.short_name_ar,
        "cause_name": product.cause_name_ar,
        "reason": "كمل الروتين باش تغطي الأسباب الثلاثة",
        "price_sar": price,
        "compare_at_sar": compare_at,
        "discount_pct": round((1 - price / compare_at) * 100),
    }


def _add_upsell(order: Order, product: Product) -> int:
    """Append the upsell line and return its price. Totals are the caller's job."""
    price = _upsell_price(product)
    order.upsell_accepted = True
    order.upsell_resolved_at = datetime.now(timezone.utc)
    order.items.append(
        OrderItem(
            product_id=product.id,
            offer_id=None,
            kind=ItemKind.upsell,
            product_name_ar=product.short_name_ar,
            product_sku=product.sku,
            offer_label_ar="إكمال الروتين · قطعة وحدة",
            unit_qty=1,
            bundles=1,
            total_units=1,
            unit_price_sar=price,
            line_total_sar=price,
        )
    )
    return price


async def _load_order(db: AsyncSession, order_id: str) -> Order:
    try:
        uid = uuid.UUID(order_id)
    except ValueError:
        raise AppError(status_code=404, code="not_found", message_ar="الطلب غير موجود")
    result = await db.execute(
        select(Order).where(Order.id == uid).options(selectinload(Order.items))
    )
    order = result.scalars().unique().one_or_none()
    if order is None:
        raise AppError(status_code=404, code="not_found", message_ar="الطلب غير موجود")
    return order


@router.post("/orders")
async def create_order(
    payload: OrderIn,
    request: Request,
    background: BackgroundTasks,
    db: AsyncSession = Depends(get_db),
) -> dict[str, Any]:
    if not payload.lines:
        raise AppError(status_code=422, code="invalid_lines", message_ar="السلة خاوية ولا ما صالحاش")

    national, e164 = _normalize_moroccan_mobile(payload.phone)
    intel = await check_ip(request.headers)
    if not intel.ok:
        raise AppError(
            status_code=403,
            code=intel.risk_code or "geo_blocked",
            message_ar="الطلب متاح غير داخل المغرب" if intel.risk_code == "geo_blocked" else "طفي الـ VPN ولا البروكسي وعاود جرب",
        )

    slugs = [line.slug for line in payload.lines]
    result = await db.execute(
        select(Product)
        .where(Product.is_active.is_(True))
        .options(selectinload(Product.offers))
    )
    products = result.scalars().unique().all()
    products_by_slug = {p.slug: p for p in products}
    if not set(slugs) <= products_by_slug.keys():
        raise AppError(status_code=422, code="unknown_product", message_ar="منتج غير موجود")

    subtotal = 0
    order = Order(
        order_number=await _order_number(db),
        customer_name=payload.name.strip()[:60],
        phone_national=national,
        phone_e164=e164,
        subtotal_sar=0,
        shipping_sar=0,
        total_sar=0,
        currency="MAD",
        payment_method=PaymentMethod.cod,
        status=OrderStatus.new,
        event_id=payload.event_id or str(uuid.uuid4()),
        client_ip=intel.ip,
        user_agent=request.headers.get("user-agent"),
        attribution=_attribution(payload, request),
        risk_flag="geo_skipped" if intel.skipped else None,
    )

    for line in payload.lines:
        product = products_by_slug[line.slug]
        offer = next((o for o in product.offers if o.qty == line.offer_qty and o.is_active), None)
        if offer is None:
            raise AppError(status_code=422, code="unknown_offer", message_ar="العرض غير موجود")
        line_total = offer.price_sar * line.bundles
        subtotal += line_total
        order.items.append(
            OrderItem(
                product_id=product.id,
                offer_id=offer.id,
                kind=ItemKind.offer,
                product_name_ar=product.short_name_ar,
                product_sku=product.sku,
                offer_label_ar=f"{offer.title_ar} · {offer.duration_label_ar}",
                unit_qty=offer.qty,
                bundles=line.bundles,
                total_units=offer.qty * line.bundles,
                unit_price_sar=offer.price_sar,
                line_total_sar=line_total,
            )
        )

    upsell = _pick_upsell(products_by_slug, slugs)
    order.upsell_offered_product_id = upsell.id
    order.upsell_expires_at = datetime.now(timezone.utc) + timedelta(minutes=UPSELL_VALIDITY_MINUTES)

    if payload.upsell_accepted and (payload.upsell_slug is None or payload.upsell_slug == upsell.slug):
        subtotal += _add_upsell(order, upsell)

    order.subtotal_sar = subtotal
    order.total_sar = subtotal
    db.add(order)
    await db.commit()
    background.add_task(send_purchase, order.id)

    items = [
        {
            "product_short_name_ar": item.product_name_ar,
            "offer_label_ar": item.offer_label_ar,
            "bundles": item.bundles,
            "total_units": item.total_units,
            "line_total_sar": item.line_total_sar,
            "slug": next((s for s, p in products_by_slug.items() if p.sku == item.product_sku), upsell.slug),
        }
        for item in order.items
    ]

    return {
        "id": str(order.id),
        "order_number": order.order_number,
        "subtotal_sar": order.subtotal_sar,
        "shipping_sar": order.shipping_sar,
        "total_sar": order.total_sar,
        "currency": order.currency,
        "event_id": order.event_id,
        "items": items,
        "upsell": _upsell_out(upsell),
        "upsell_expires_at": order.upsell_expires_at.isoformat() if order.upsell_expires_at else None,
    }


@router.post("/orders/{order_id}/upsell")
async def accept_upsell(order_id: str, db: AsyncSession = Depends(get_db)) -> dict[str, Any]:
    """Add the offered product from the thank-you page, once, before it expires."""
    order = await _load_order(db, order_id)
    if order.upsell_accepted:
        raise AppError(status_code=409, code="already_applied", message_ar="العرض مضاف مسبقاً")
    if order.upsell_expires_at is None or datetime.now(timezone.utc) > order.upsell_expires_at:
        raise AppError(status_code=410, code="expired", message_ar="انتهى العرض")
    product = await db.scalar(
        select(Product)
        .where(Product.id == order.upsell_offered_product_id, Product.is_active.is_(True))
        .options(selectinload(Product.offers))
    )
    if product is None:
        raise AppError(status_code=422, code="unknown_product", message_ar="منتج غير موجود")
    price = _add_upsell(order, product)
    order.subtotal_sar += price
    order.total_sar += price
    await db.commit()
    return {"id": str(order.id), "order_number": order.order_number, "total_sar": order.total_sar}


@router.get("/orders/{order_id}/summary")
async def order_summary(order_id: str, db: AsyncSession = Depends(get_db)) -> dict[str, Any]:
    order = await _load_order(db, order_id)
    items = [
        {
            "product_short_name_ar": item.product_name_ar,
            "offer_label_ar": item.offer_label_ar,
            "bundles": item.bundles,
            "total_units": item.total_units,
            "line_total_sar": item.line_total_sar,
            "slug": item.product_sku,
        }
        for item in order.items
    ]
    return {
        "id": str(order.id),
        "order_number": order.order_number,
        "phone_masked": f"0{order.phone_national[0]}***{order.phone_national[-4:]}",
        "phone_e164": order.phone_e164,
        "subtotal_sar": order.subtotal_sar,
        "shipping_sar": order.shipping_sar,
        "total_sar": order.total_sar,
        "currency": order.currency,
        "items": items,
        "created_at": order.created_at.isoformat(),
    }
