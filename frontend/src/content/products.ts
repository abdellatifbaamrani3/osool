import { catalog, DEFAULT_OFFER_QTY, type CatalogItem, type Slug } from "./catalog";

export type Offer = {
  qty: number;
  priceMad: number;
  title: string;
  duration: string;
  badge?: string;
  isDefault: boolean;
};

/** The translated half of a product. Every language must supply all of it. */
export type ProductText = {
  name: string;
  shortName: string;
  imageAlt: string;
  pageAlts: { hero: string; mechanism: string; howto: string };
  subtitle: string;
  hook: string;
  causeName: string;
  benefits: string[];
  mechanismTitle: string;
  mechanismSteps: { title: string; body: string }[];
  ingredients: { name: string; conc: string; role: string }[];
  evidence: { number: string; claim: string; source: string; limit: string }[];
  evidenceFooter: string;
  timeline: { when: string; what: string }[];
  howtoTitle: string;
  howtoSteps: string[];
  howtoWarning?: string;
  safety: string[];
  faq: { q: string; a: string }[];
  recognition: string[];
  comparisonTitle: string;
  comparisonNote: string;
  /** Duration label for one, two and three units. */
  durations: [string, string, string];
};

export type ProductsText = {
  offerTitles: [string, string, string];
  mostPopular: string;
  bestValue: string;
  items: Record<Slug, ProductText>;
};

export type Product = CatalogItem & ProductText & { offers: Offer[] };

export function buildProducts(text: ProductsText): Product[] {
  return catalog.map((item) => {
    const t = text.items[item.slug];
    return {
      ...item,
      ...t,
      offers: item.prices.map((priceMad, i) => ({
        qty: i + 1,
        priceMad,
        title: text.offerTitles[i],
        duration: t.durations[i],
        badge: [undefined, text.mostPopular, text.bestValue][i],
        isDefault: i + 1 === DEFAULT_OFFER_QTY,
      })),
    };
  });
}

/** Backend order summaries identify a product by SKU, so accept either. */
export function findProduct(products: Product[], slugOrSku: string | undefined) {
  return products.find((p) => p.slug === slugOrSku || p.sku === slugOrSku);
}

export function singlePriceMad(product: CatalogItem): number {
  return product.prices[0];
}
