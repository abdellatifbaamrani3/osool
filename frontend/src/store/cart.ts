"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEFAULT_OFFER_QTY,
  getCatalogItem,
  offerPriceMad,
} from "@/content/catalog";

/** Holds no copy: names and offer titles are looked up in the active language. */
export type CartLine = {
  key: string;
  slug: string;
  productId: string;
  offerId: string;
  offerQty: number;
  unitPriceMad: number;
  bundles: number;
  causeNumber: number;
};

type CartState = {
  lines: CartLine[];
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  addOffer: (slug: string, offerQty: number, bundles?: number) => void;
  setBundles: (key: string, bundles: number) => void;
  removeLine: (key: string) => void;
  clear: () => void;
  totalMad: () => number;
  itemCount: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isCartOpen: false,
      isCheckoutOpen: false,

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      openCheckout: () => set({ isCheckoutOpen: true, isCartOpen: true }),
      closeCheckout: () => set({ isCheckoutOpen: false }),

      addOffer: (slug, offerQty, bundles = 1) => {
        const product = getCatalogItem(slug);
        const unitPriceMad = offerPriceMad(slug, offerQty);
        if (!product || unitPriceMad === undefined) return;

        const key = `${slug}:${offerQty}`;
        if (get().lines.some((l) => l.key === key)) {
          set({
            lines: get().lines.map((l) =>
              l.key === key ? { ...l, bundles: l.bundles + bundles } : l,
            ),
            isCartOpen: true,
          });
          return;
        }
        const line: CartLine = {
          key,
          slug,
          productId: product.sku,
          offerId: `${slug}-q${offerQty}`,
          offerQty,
          unitPriceMad,
          bundles,
          causeNumber: product.causeNumber,
        };
        set({ lines: [...get().lines, line], isCartOpen: true });
      },

      setBundles: (key, bundles) => {
        if (bundles < 1) {
          get().removeLine(key);
          return;
        }
        set({
          lines: get().lines.map((l) =>
            l.key === key ? { ...l, bundles } : l,
          ),
        });
      },

      removeLine: (key) =>
        set({ lines: get().lines.filter((l) => l.key !== key) }),

      clear: () =>
        set({
          lines: [],
          isCartOpen: false,
          isCheckoutOpen: false,
        }),

      totalMad: () =>
        get().lines.reduce((sum, l) => sum + l.unitPriceMad * l.bundles, 0),

      itemCount: () => get().lines.reduce((sum, l) => sum + l.bundles, 0),
    }),
    {
      // v1 carts held riyal prices and Arabic names, so they are left behind.
      name: "osool_cart_v2",
      partialize: (s) => ({ lines: s.lines }),
      // Avoid SSR/localStorage races that can 500 product pages in next dev.
      skipHydration: true,
    },
  ),
);

export function addDefaultOffer(slug: string) {
  useCart.getState().addOffer(slug, DEFAULT_OFFER_QTY);
}
