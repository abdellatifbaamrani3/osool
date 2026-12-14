"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Banknote, Check, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { findProduct } from "@/content/products";
import { getCrossSell } from "@/lib/crossSell";
import { useContent } from "@/lib/i18n/client";
import { addDefaultOffer, useCart } from "@/store/cart";
import { Button, ButtonLink } from "@/components/ui/Button";
import { LTR } from "@/components/ui/LTR";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ProductImage } from "@/components/commerce/ProductImage";
import { isLaunchPath, launchPackshotSrc } from "@/lib/snapSafe";
import { usePathname } from "next/navigation";

export function CartDrawer() {
  const { ui, pages, products } = useContent();
  const {
    lines,
    isCartOpen,
    isCheckoutOpen,
    closeCart,
    openCheckout,
    setBundles,
    removeLine,
    totalMad,
    itemCount,
  } = useCart();
  const pathname = usePathname();
  const snapSafe = isLaunchPath(pathname);

  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isCheckoutOpen) closeCart();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isCartOpen, isCheckoutOpen, closeCart]);

  if (!isCartOpen) return null;

  const total = totalMad();
  const count = itemCount();
  const crossSell = snapSafe
    ? []
    : getCrossSell(lines.map((l) => l.slug));
  const missingCount = new Set(
    products.map((p) => p.slug).filter((s) => !lines.some((l) => l.slug === s)),
  ).size;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={ui.cart.title}>
      <button
        type="button"
        className="absolute inset-0 bg-[rgba(16,26,23,.45)]"
        aria-label={ui.common.close}
        onClick={closeCart}
      />

      <div className="relative flex h-[100dvh] w-full max-w-[420px] flex-col bg-ivory shadow-[var(--shadow-lg)]">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-sand-200 px-4">
          <h2 className="text-h3 text-brand-900">
            {ui.cart.title}
            {count > 0 ? (
              <span className="ms-2 text-muted">
                <LTR>({count})</LTR>
              </span>
            ) : null}
          </h2>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[var(--radius-md)] text-brand-800 hover:bg-brand-50"
            aria-label={ui.common.close}
            onClick={closeCart}
          >
            <X className="size-5" aria-hidden />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center py-10 text-center">
              <ShoppingBag className="size-12 text-sand-200" aria-hidden />
              <p className="mt-4 text-h3 text-brand-900">{ui.cart.empty}</p>
              <p className="mt-2 max-w-xs text-body text-ink-soft">
                {snapSafe
                  ? ui.cart.launchEmptySub
                  : ui.cart.emptySub}
              </p>
              <ButtonLink
                href={snapSafe ? "/launch" : "/collection"}
                className="mt-6"
                onClick={closeCart}
              >
                {ui.cta.seeProducts}
              </ButtonLink>
            </div>
          ) : (
            <>
              <ul className="space-y-4">
                {lines.map((line) => {
                  const product = findProduct(products, line.slug);
                  const offer = product?.offers.find(
                    (o) => o.qty === line.offerQty,
                  );
                  return (
                    <li
                      key={line.key}
                      className="flex gap-3 rounded-[var(--radius-lg)] bg-white p-3 ring-1 ring-sand-200"
                    >
                      <div className="size-16 shrink-0 overflow-hidden rounded-[var(--radius-md)]">
                        {product ? (
                          <ProductImage
                            product={product}
                            src={
                              snapSafe
                                ? launchPackshotSrc(product.slug, product.imageSrc)
                                : undefined
                            }
                            alt={snapSafe ? pages.launch.imageAlt : undefined}
                            ratio="1/1"
                            className="rounded-none ring-0"
                            sizes="64px"
                          />
                        ) : (
                          <PlaceholderImage
                            label={line.productId}
                            ratio="1/1"
                            className="rounded-none ring-0"
                          />
                        )}
                      </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-body font-medium text-brand-900">
                        {product?.shortName}
                      </p>
                      <p className="text-body-sm text-muted">
                        {offer?.title} · {offer?.duration}
                      </p>
                      <p className="mt-1 text-body font-medium tabular-nums text-brand-900">
                        {line.bundles > 1 ? (
                          <>
                            <LTR>{line.bundles}</LTR> ×{" "}
                            <LTR>{line.unitPriceMad}</LTR> ={" "}
                          </>
                        ) : null}
                        <LTR>{line.unitPriceMad * line.bundles}</LTR>{" "}
                        {ui.common.currency}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="inline-flex items-center rounded-[var(--radius-md)] border border-sand-200">
                          <button
                            type="button"
                            className="inline-flex size-9 items-center justify-center"
                            aria-label={ui.cart.decrease}
                            onClick={() =>
                              setBundles(line.key, line.bundles - 1)
                            }
                          >
                            <Minus className="size-4" aria-hidden />
                          </button>
                          <span className="min-w-6 text-center text-body-sm tabular-nums">
                            <LTR>{line.bundles}</LTR>
                          </span>
                          <button
                            type="button"
                            className="inline-flex size-9 items-center justify-center"
                            aria-label={ui.cart.increase}
                            onClick={() =>
                              setBundles(line.key, line.bundles + 1)
                            }
                          >
                            <Plus className="size-4" aria-hidden />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="inline-flex size-9 items-center justify-center rounded-[var(--radius-md)] text-muted hover:bg-urgent-bg hover:text-urgent"
                          aria-label={ui.cart.remove}
                          onClick={() => removeLine(line.key)}
                        >
                          <Trash2 className="size-4" aria-hidden />
                        </button>
                      </div>
                    </div>
                  </li>
                  );
                })}
              </ul>

              {snapSafe ? null : (
              <div className="mt-6">
                {crossSell.length > 0 ? (
                  <>
                    <h3 className="text-h3 text-brand-900">
                      {ui.cart.crossSellTitle}
                    </h3>
                    <p className="mt-1 text-body-sm text-ink-soft">
                      {missingCount === 1
                        ? ui.cart.crossSellSubOne
                        : ui.cart.crossSellSubTwo}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {crossSell.map(({ slug, reason }) => {
                        const product = findProduct(products, slug);
                        if (!product) return null;
                        return (
                        <li
                          key={product.slug}
                          className="flex gap-3 rounded-[var(--radius-lg)] bg-white p-3 ring-1 ring-sand-200"
                        >
                          <div className="size-20 shrink-0 overflow-hidden rounded-[var(--radius-md)]">
                            <ProductImage
                              product={product}
                              ratio="1/1"
                              className="rounded-none ring-0"
                              sizes="80px"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-body font-medium text-brand-900">
                              {product.shortName}
                            </p>
                            <p className="text-label text-gold-600">
                              {ui.cart.cause} {["", "①", "②", "③"][product.causeNumber]} —{" "}
                              {product.causeName}
                            </p>
                            <p className="mt-1 text-body-sm text-ink-soft">
                              {ui.crossSell[reason]}
                            </p>
                            <div className="mt-2 flex items-center justify-between gap-2">
                              <p className="text-body-sm font-medium text-brand-900">
                                <LTR>
                                  {(
                                    product.offers.find((o) => o.isDefault) ??
                                    product.offers[0]
                                  ).priceMad}
                                </LTR>{" "}
                                {ui.common.currency}
                              </p>
                              <Button
                                size="sm"
                                variant={
                                  addedSlug === product.slug
                                    ? "secondary"
                                    : "primary"
                                }
                                onClick={() => {
                                  addDefaultOffer(product.slug);
                                  setAddedSlug(product.slug);
                                  window.setTimeout(
                                    () => setAddedSlug(null),
                                    1500,
                                  );
                                }}
                                data-cta={`cart-crosssell-${product.slug}`}
                              >
                                {addedSlug === product.slug ? (
                                  <>
                                    <Check className="size-4" aria-hidden />
                                    {ui.cta.added}
                                  </>
                                ) : (
                                  ui.cta.addToCart
                                )}
                              </Button>
                            </div>
                          </div>
                        </li>
                        );
                      })}
                    </ul>
                  </>
                ) : (
                  <div className="rounded-[var(--radius-lg)] bg-brand-50 p-4 text-body-sm text-brand-800 ring-1 ring-brand-100">
                    {ui.cart.systemComplete}
                  </div>
                )}
              </div>
              )}

              <ul className="mt-6 space-y-2 text-body-sm text-brand-700">
                <li className="flex items-center gap-2">
                  <Check className="size-4" aria-hidden /> {ui.trust.cod.label}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4" aria-hidden />{" "}
                  {ui.trust.delivery.label}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4" aria-hidden />{" "}
                  {ui.trust.discreet.label}
                </li>
              </ul>
            </>
          )}
        </div>

        <footer
          className="shrink-0 border-t border-sand-200 bg-white px-4 pt-4 shadow-[0_-8px_24px_rgba(16,26,23,.06)]"
          style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
        >
          <div className="flex items-baseline justify-between">
            <span className="text-body text-ink-soft">{ui.cart.total}</span>
            <span className="text-h3 tabular-nums text-brand-900">
              <LTR>{total}</LTR> {ui.common.currency}
            </span>
          </div>
          <p className="mt-1 text-body-sm text-muted">{ui.cart.freeShip}</p>
          <Button
            size="xl"
            fullWidth
            className="mt-3"
            disabled={lines.length === 0}
            onClick={openCheckout}
            data-cta="cart-checkout"
          >
            {ui.cta.checkout}
          </Button>
          <p className="mt-2 flex items-center justify-center gap-1.5 text-body-sm text-muted">
            <Banknote className="size-4" aria-hidden />
            {ui.cart.codNote}
          </p>
          {lines.length === 0 || snapSafe ? null : (
            <p className="mt-2 text-center">
              <Link
                href="/collection"
                className="text-body-sm text-brand-700 underline"
                onClick={closeCart}
              >
                {ui.cta.continueShopping}
              </Link>
            </p>
          )}
        </footer>
      </div>
    </div>
  );
}
