/**
 * Language-neutral product facts: prices, SKUs, images, concentrations.
 * Prices are in Moroccan dirhams (MAD). Keep them in sync with
 * backend/data/products-seed.csv and backend/data/offers-seed.csv.
 */
export const CURRENCY = "MAD";

export const SERUM = "redensyl-biotin-hair-serum";
export const DROPS = "iron-bisglycinate-drops";
export const AMP = "pdrn-scalp-ampoule";

export type Slug = typeof SERUM | typeof DROPS | typeof AMP;

export type CatalogItem = {
  slug: Slug;
  sku: string;
  imageSrc: string;
  pageImages: { hero: string; mechanism: string; howto: string };
  causeNumber: 1 | 2 | 3;
  requiresSupplementWarnings: boolean;
  /** Price of one, two and three units. */
  prices: [number, number, number];
};

/**
 * Premium ladder: the single is the reference price and multi-buy saves ~10%
 * (two) and ~17% (three). Deeper cuts read as a discount brand and teach the
 * customer to wait for a sale.
 */
export const catalog: CatalogItem[] = [
  {
    slug: SERUM,
    sku: "OSL-SER-30",
    imageSrc: "/products/redensyl-biotin-hair-serum-osool.webp",
    pageImages: {
      hero: "/product-pages/serum-hero-osool.webp",
      mechanism: "/product-pages/serum-mechanism.webp",
      howto: "/product-pages/serum-howto.webp",
    },
    causeNumber: 1,
    requiresSupplementWarnings: false,
    prices: [299, 539, 749],
  },
  {
    slug: DROPS,
    sku: "OSL-IRN-60",
    imageSrc: "/products/iron-bisglycinate-drops-osool.webp",
    pageImages: {
      hero: "/product-pages/iron-hero-osool.webp",
      mechanism: "/product-pages/iron-mechanism.webp",
      howto: "/product-pages/iron-howto-osool.webp",
    },
    causeNumber: 2,
    requiresSupplementWarnings: true,
    prices: [249, 449, 619],
  },
  {
    slug: AMP,
    sku: "OSL-PDR-15",
    imageSrc: "/products/pdrn-scalp-ampoule-osool.webp",
    pageImages: {
      hero: "/product-pages/pdrn-hero-osool.webp",
      mechanism: "/product-pages/pdrn-mechanism.webp",
      howto: "/product-pages/pdrn-howto.webp",
    },
    causeNumber: 3,
    requiresSupplementWarnings: false,
    prices: [269, 485, 669],
  },
];

export function getCatalogItem(slug: string): CatalogItem | undefined {
  return catalog.find((p) => p.slug === slug);
}

/** Index 1 (two units) is the preselected offer. */
export const DEFAULT_OFFER_QTY = 2;

export function offerPriceMad(slug: string, qty: number): number | undefined {
  return getCatalogItem(slug)?.prices[qty - 1];
}
