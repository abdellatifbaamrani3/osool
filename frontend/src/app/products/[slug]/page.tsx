import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findProduct } from "@/content/products";
import { getServerContent } from "@/lib/i18n/server";
import { ProductPageClient } from "@/components/product/ProductPageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { pages, products } = await getServerContent();
  const product = findProduct(products, slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.hook} — ${product.subtitle}. ${pages.pdp.metaSuffix}`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { products } = await getServerContent();
  const product = findProduct(products, slug);
  if (!product) notFound();
  return <ProductPageClient product={product} />;
}
