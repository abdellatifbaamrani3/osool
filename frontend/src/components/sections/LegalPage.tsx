import Link from "next/link";
import type { Legal } from "@/content/ar/legal";
import { Container } from "@/components/layout/Container";
import { LTR } from "@/components/ui/LTR";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServerContent, getServerLegal } from "@/lib/i18n/server";

type DocKey = "shipping" | "privacy" | "returns" | "terms";

const RELATED: Record<DocKey, DocKey[]> = {
  shipping: ["returns", "terms"],
  privacy: ["terms"],
  returns: ["shipping", "terms"],
  terms: ["returns", "privacy"],
};

export async function legalMetadata(doc: DocKey) {
  const { title, metaDescription } = (await getServerLegal())[doc];
  return { title, description: metaDescription };
}

export async function LegalPage({ doc }: { doc: DocKey }) {
  const legal: Legal = await getServerLegal();
  const { email } = (await getServerContent()).ui.footer;
  const { title, sub, sections, contactNote } = legal[doc];

  return (
    <section className="section-pad bg-ivory">
      <Container>
        <SectionHeading align="start" title={title} sub={sub} />
        <p className="mt-4 text-body-sm text-muted">
          {legal.updatedLabel} {legal.updated}
        </p>

        <div className="mx-auto mt-10 max-w-[42rem] space-y-6">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-[var(--radius-lg)] bg-white p-6 ring-1 ring-sand-200"
            >
              <h2 className="text-h3 text-brand-900">{section.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {section.body.map((line) => (
                  <li key={line} className="text-body text-ink-soft">
                    {line}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <p className="text-body text-ink-soft">
            {contactNote}{" "}
            <a href={`mailto:${email}`} className="text-brand-700 underline">
              <LTR>{email}</LTR>
            </a>
          </p>
          <p className="text-body-sm text-muted">
            {legal.seeAlso}{" "}
            {RELATED[doc].map((key, i) => (
              <span key={key}>
                {i > 0 ? " · " : null}
                <Link href={`/${key}`} className="text-brand-700 underline">
                  {legal[key].title}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </Container>
    </section>
  );
}
