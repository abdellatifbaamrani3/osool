import { AMP, DROPS, SERUM, catalog, type Slug } from "@/content/catalog";

export type CrossSellReason =
  | "serum_drops"
  | "serum_amp"
  | "drops_serum"
  | "drops_amp"
  | "amp_serum"
  | "amp_drops"
  | "fallback";

/** Keys into `ui.crossSell`, as [already in the cart][suggested]. */
const REASONS: Record<string, Partial<Record<Slug, CrossSellReason>>> = {
  [SERUM]: { [DROPS]: "serum_drops", [AMP]: "serum_amp" },
  [DROPS]: { [SERUM]: "drops_serum", [AMP]: "drops_amp" },
  [AMP]: { [SERUM]: "amp_serum", [DROPS]: "amp_drops" },
};

/** Suggest first what completes the serum, then the serum itself (docs/08 §2). */
const PRIORITY: Record<string, Slug[]> = {
  [SERUM]: [DROPS, AMP],
  [DROPS]: [SERUM, AMP],
  [AMP]: [SERUM, DROPS],
};

/** Products missing from the cart. Callers look the copy up by slug and reason. */
export function getCrossSell(
  cartSlugs: string[],
): { slug: Slug; reason: CrossSellReason }[] {
  const inCart = new Set(cartSlugs);
  const anchor = cartSlugs[0] ?? SERUM;
  const order = PRIORITY[anchor] ?? catalog.map((p) => p.slug);
  return order
    .filter((slug) => !inCart.has(slug))
    .slice(0, 2)
    .map((slug) => ({ slug, reason: REASONS[anchor]?.[slug] ?? "fallback" }));
}
