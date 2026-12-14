import type { Metadata } from "next";
import { getServerContent } from "@/lib/i18n/server";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { LTR } from "@/components/ui/LTR";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getServerContent()).ui.nav.contact };
}

export default async function ContactPage() {
  const { ui, pages } = await getServerContent();

  return (
    <section className="section-pad">
      <Container>
        <SectionHeading
          title={pages.contact.title}
          sub={pages.contact.sub}
        />
        <div className="mx-auto mt-10 max-w-md text-center">
          <ButtonLink
            href={whatsappLink(ui.whatsapp.prefill)}
            size="xl"
            fullWidth
          >
            {ui.cta.whatsapp}
          </ButtonLink>
          <p className="mt-6 text-body-sm text-muted">{ui.footer.emailLabel}</p>
          <a
            href={`mailto:${ui.footer.email}`}
            className="mt-1 inline-block text-h3 text-brand-900 underline-offset-4 hover:underline"
          >
            <LTR>{ui.footer.email}</LTR>
          </a>
        </div>
      </Container>
    </section>
  );
}
