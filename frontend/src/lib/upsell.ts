import type { Content } from "@/content";
import {
  AMP,
  DROPS,
  SERUM,
  getCatalogItem,
  type CatalogItem,
  type Slug,
} from "@/content/catalog";

/**
 * Discount applied to the completion offer shown after checkout. Kept modest
 * on purpose: a deep post-purchase cut tells the customer the price they just
 * paid was never real, and it poisons every repeat purchase after it.
 */
export const UPSELL_DISCOUNT = 0.2;

/** How long the pre-confirm offer stays on screen before auto-continuing. */
export const UPSELL_HOLD_SECONDS = 14;

/**
 * Server-side validity window for accepting the offer. This exists to stop a
 * stale tab from mutating an order hours later — it is never surfaced as a
 * countdown in the UI.
 */
export const UPSELL_VALIDITY_MINUTES = 30;

/** Key of the why-this-one copy in `ui.upsell.reasons` (docs/08 §3.1). */
type UpsellReason = keyof Content["ui"]["upsell"]["reasons"];

export type UpsellOffer = {
  slug: Slug;
  reason_key: UpsellReason;
  price_sar: number;
  compare_at_sar: number;
  discount_pct: number;
};

/** Offer price: the product's own single price less the completion discount. */
export function upsellPriceFor(product: CatalogItem): number {
  const full = product.prices[0];
  return Math.round((full * (1 - UPSELL_DISCOUNT)) / 10) * 10 - 1;
}

/** Pick the highest-priority product not already in the order (docs/08 §3.1). */
export function pickUpsell(orderSlugs: string[]): UpsellOffer {
  const ordered = new Set(orderSlugs);
  const serum = ordered.has(SERUM);
  const drops = ordered.has(DROPS);
  const amp = ordered.has(AMP);

  let pick: [Slug, UpsellReason];
  if (serum && drops && amp) pick = [SERUM, "all"];
  else if (serum && drops) pick = [AMP, "serumdrops_amp"];
  else if (serum && amp) pick = [DROPS, "serumamp_drops"];
  else if (drops && amp) pick = [SERUM, "dropsamp_serum"];
  else if (drops) pick = [SERUM, "drops_serum"];
  else if (amp) pick = [SERUM, "amp_serum"];
  else pick = [AMP, "serum_amp"];

  const [slug, reasonKey] = pick;
  const product = getCatalogItem(slug) as CatalogItem;
  const compareAt = product.prices[0];
  const price = upsellPriceFor(product);
  return {
    slug: product.slug,
    reason_key: reasonKey,
    price_sar: price,
    compare_at_sar: compareAt,
    discount_pct: Math.round((1 - price / compareAt) * 100),
  };
}

export function upsellExpiresAt(from = new Date()): string {
  return new Date(
    from.getTime() + UPSELL_VALIDITY_MINUTES * 60 * 1000,
  ).toISOString();
}
