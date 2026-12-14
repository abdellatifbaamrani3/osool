import type { Metadata } from "next";
import { getServerContent } from "@/lib/i18n/server";
import { Container } from "@/components/layout/Container";
import { TrustStrip } from "@/components/commerce/TrustStrip";
import { ProductCard } from "@/components/commerce/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export async function generateMetadata(): Promise<Metadata> {
  const { ui, pages } = await getServerContent();
  return {
    title: ui.nav.collection,
    description: pages.collection.metaDescription,
  };
}

export default async function CollectionPage() {
  const { ui, pages, products } = await getServerContent();
  const { collection } = pages;
  return (
    <>
      <section className="section-pad bg-ivory pb-10">
        <Container>
          <SectionHeading
            eyebrow={ui.brand.descriptor}
            title={collection.title}
            sub={collection.sub}
          />
        </Container>
      </section>

      <TrustStrip />

      <section className="section-pad bg-ivory pt-10">
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>

          <div className="mt-12 rounded-[var(--radius-xl)] bg-brand-900 px-6 py-10 text-center md:px-10">
            <h2 className="text-h2 text-ivory">{collection.unsureTitle}</h2>
            <p className="mx-auto mt-3 max-w-lg text-body-lg text-gold-200">
              {collection.unsureBody}
            </p>
            <ButtonLink
              href="/products/redensyl-biotin-hair-serum"
              variant="gold"
              size="xl"
              className="mt-6"
              data-cta="collection-start-serum"
            >
              {collection.unsureCta}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
