"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  LANGS,
  LANG_COOKIE,
  LANG_COOKIE_MAX_AGE,
  type Lang,
} from "@/lib/i18n/config";
import { useContent } from "@/lib/i18n/client";

const LABELS: Record<Lang, { short: string; full: string }> = {
  ar: { short: "عربي", full: "العربية" },
  fr: { short: "FR", full: "Français" },
  en: { short: "EN", full: "English" },
};

/** Pill showing the current language; opens a list that slides down. */
export function LanguageSwitcher() {
  const { lang, ui } = useContent();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [target, setTarget] = useState<Lang>(lang);
  // Update at once on click, then follow whatever the server rendered.
  const active = isPending ? target : lang;

  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function choose(next: Lang) {
    setOpen(false);
    triggerRef.current?.focus();
    if (next === active) return;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=${LANG_COOKIE_MAX_AGE}; samesite=lax`;

    // A leftover ?lang= would override the cookie on the next request.
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      window.location.assign(url);
      return;
    }
    setTarget(next);
    startTransition(() => router.refresh());
  }

  return (
    <div
      ref={rootRef}
      className="relative shrink-0"
      onBlur={(e) => {
        // Tabbing out closes it; a null target is just a click on empty space.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        dir="ltr"
        aria-label={`${ui.languageLabel}: ${LABELS[active].full}`}
        aria-expanded={open}
        aria-controls="language-list"
        onClick={() => setOpen((v) => !v)}
        data-cta="lang-menu"
        className="relative inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-brand-900 px-3 text-[13px] after:absolute after:-inset-1 font-semibold text-ivory ring-1 ring-brand-700 transition-colors hover:bg-brand-800"
      >
        <span lang={active}>{LABELS[active].short}</span>
        <ChevronDown
          aria-hidden
          className={`size-3.5 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>

      <ul
        id="language-list"
        dir="ltr"
        aria-label={ui.languageLabel}
        className={`absolute top-full z-50 mt-2 w-24 origin-top overflow-hidden rounded-[14px] bg-brand-900 shadow-[var(--shadow-lg)] ring-1 ring-brand-700 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${
          lang === "ar" ? "left-0" : "right-0"
        } ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
      >
        {LANGS.map((code) => (
          <li key={code}>
            <button
              type="button"
              lang={code}
              aria-label={LABELS[code].full}
              aria-current={active === code ? "true" : undefined}
              onClick={() => choose(code)}
              data-cta={`lang-${code}`}
              className={`flex h-10 w-full cursor-pointer items-center justify-center text-[14px] font-semibold transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold-500 ${
                active === code ? "bg-white text-brand-900" : "text-ivory hover:bg-brand-700"
              }`}
            >
              {LABELS[code].short}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
