"use client";

import { useMemo, useState } from "react";
import { DEFAULT_OFFER_QTY } from "@/content/catalog";
import { findProduct } from "@/content/products";
import { useContent } from "@/lib/i18n/client";
import { LAUNCH_SERUM_IMAGE, LAUNCH_SERUM_SLUG } from "@/lib/snapSafe";
import { useCart } from "@/store/cart";
import { OfferSelector } from "@/components/commerce/OfferSelector";
import { StickyAddToCart } from "@/components/commerce/StickyAddToCart";
import { Button } from "@/components/ui/Button";
import { LTR } from "@/components/ui/LTR";

export function LaunchBuyBox() {
  const { ui, pages, products } = useContent();
  const product = findProduct(products, LAUNCH_SERUM_SLUG);
  const addOffer = useCart((s) => s.addOffer);
  const [qty, setQty] = useState(DEFAULT_OFFER_QTY);

  const offers = useMemo(() => {
    if (!product) return [];
    return product.offers.map((o, i) => ({
      ...o,
      duration: pages.launch.durations[i],
    }));
  }, [product, pages]);

  const offer = useMemo(
    () => offers.find((o) => o.qty === qty) ?? offers[0],
    [offers, qty],
  );

  if (!product || !offer) return null;

  const selectedProduct = product;
  const selectedOffer = offer;
  const displayProduct = {
    ...selectedProduct,
    imageSrc: LAUNCH_SERUM_IMAGE,
    imageAlt: pages.launch.imageAlt,
  };

  function onAdd() {
    addOffer(selectedProduct.slug, selectedOffer.qty);
  }

  return (
    <>
      <div id="offer" className="rounded-[var(--radius-xl)] bg-white p-5 ring-1 ring-sand-200 md:p-6">
        <OfferSelector
          offers={offers}
          selectedQty={qty}
          onChange={setQty}
        />
        <Button
          size="xl"
          fullWidth
          className="mt-5 font-bold"
          onClick={onAdd}
          data-cta="launch-atc"
        >
          {ui.cta.addToCart} — <LTR>{offer.priceMad}</LTR> {ui.common.currency}
        </Button>
        <p className="mt-3 text-center text-body-sm text-muted">
          {ui.trust.cod.label} · {ui.trust.delivery.label} · {ui.common.pricesVat}
        </p>
      </div>
      <StickyAddToCart product={displayProduct} offer={offer} onAdd={onAdd} />
    </>
  );
}
