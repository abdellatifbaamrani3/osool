import type { Lang } from "@/lib/i18n/config";
import { buildProducts, type Product } from "./products";
import { ui as arUi } from "./ar/ui";
import { home as arHome } from "./ar/home";
import { pages as arPages } from "./ar/pages";
import { productsText as arProducts } from "./ar/products";
import { ui as frUi } from "./fr/ui";
import { home as frHome } from "./fr/home";
import { pages as frPages } from "./fr/pages";
import { productsText as frProducts } from "./fr/products";
import { ui as enUi } from "./en/ui";
import { home as enHome } from "./en/home";
import { pages as enPages } from "./en/pages";
import { productsText as enProducts } from "./en/products";

/**
 * All copy for one language. Imports every language, so only use it on the
 * server; client components read the active one through `useContent()`.
 */
export type Content = {
  lang: Lang;
  ui: typeof arUi;
  home: typeof arHome;
  pages: typeof arPages;
  products: Product[];
};

const contents: Record<Lang, Content> = {
  ar: {
    lang: "ar",
    ui: arUi,
    home: arHome,
    pages: arPages,
    products: buildProducts(arProducts),
  },
  fr: {
    lang: "fr",
    ui: frUi,
    home: frHome,
    pages: frPages,
    products: buildProducts(frProducts),
  },
  en: {
    lang: "en",
    ui: enUi,
    home: enHome,
    pages: enPages,
    products: buildProducts(enProducts),
  },
};

export function getContent(lang: Lang): Content {
  return contents[lang];
}
