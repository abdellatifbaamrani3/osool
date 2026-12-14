"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { Content } from "@/content";
import { useContent } from "@/lib/i18n/client";
import { Logo } from "@/components/ui/Logo";
import { LTR } from "@/components/ui/LTR";
import { Container } from "./Container";
import { isLaunchPath } from "@/lib/snapSafe";
import { usePathname } from "next/navigation";

type FooterGroup = {
  id: string;
  title: string;
  links: { href: string; label: string }[];
};

function footerGroups(ui: Content["ui"]): FooterGroup[] {
  return [
  {
    id: "shop",
    title: ui.footer.shop,
    links: [
      { href: "/collection", label: ui.nav.collection },
      { href: "/#how", label: ui.nav.protocol },
      { href: "/#proof", label: ui.nav.science },
    ],
  },
  {
    id: "help",
    title: ui.footer.help,
    links: [
      { href: "/#faq", label: ui.footer.faq },
      { href: "/#guarantee", label: ui.nav.guarantee },
      { href: "/contact", label: ui.nav.contact },
    ],
  },
  {
    id: "policies",
    title: ui.footer.legal,
    links: [
      { href: "/privacy", label: ui.footer.privacy },
      { href: "/shipping", label: ui.footer.shipping },
      { href: "/returns", label: ui.footer.returns },
      { href: "/terms", label: ui.footer.terms },
    ],
  },
  ];
}

function FooterAccordion({ group }: { group: FooterGroup }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-b-0 md:border-0">
      <button
        type="button"
        className="flex w-full items-center justify-between py-4 text-start md:pointer-events-none md:cursor-default md:py-0 md:pb-4"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-label font-medium tracking-wide text-gold-300">
          {group.title}
        </span>
        <ChevronDown
          aria-hidden
          className={`size-5 text-gold-300 transition-transform duration-[var(--dur-base)] md:hidden ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <ul
        className={`space-y-3 pb-4 text-body-sm text-gold-200 md:block md:pb-0 ${
          open ? "block" : "hidden"
        }`}
      >
        {group.links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="block py-0.5 hover:text-ivory">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const { ui, pages } = useContent();
  const groups = footerGroups(ui);
  const pathname = usePathname();
  const snapSafe = isLaunchPath(pathname);
  const visibleGroups = snapSafe
    ? groups.filter((g) => g.id === "policies")
    : groups;

  return (
    <footer className="bg-brand-900 text-ivory">
      <Container className="section-pad grid gap-0 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
        <div className="mb-6 md:mb-0 lg:col-span-1">
          <Logo variant="inverse" href={snapSafe ? "/launch" : "/"} />
          <p className="mt-5 max-w-xs text-body-sm text-gold-200">
            {snapSafe ? pages.launch.footerBlurb : ui.footer.blurb}
          </p>
          <a
            href={`mailto:${ui.footer.email}`}
            className="mt-4 inline-block text-body-sm text-gold-200 hover:text-ivory"
          >
            {ui.footer.emailLabel}: <LTR>{ui.footer.email}</LTR>
          </a>
        </div>

        {visibleGroups.map((group) => (
          <FooterAccordion key={group.id} group={group} />
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-body-sm text-gold-300 md:flex-row md:items-center md:justify-between">
          <p>{ui.footer.copyright}</p>
          <p>
            {ui.footer.vat} · {ui.footer.country}
          </p>
        </Container>
      </div>
    </footer>
  );
}
