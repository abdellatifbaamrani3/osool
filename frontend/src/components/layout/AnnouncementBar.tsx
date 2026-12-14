"use client";

import { useContent } from "@/lib/i18n/client";

export function AnnouncementBar() {
  const { ui } = useContent();
  return (
    <div className="bg-brand-900 px-4 py-2 text-center text-label font-medium tracking-wide text-gold-300">
      {ui.announcement}
    </div>
  );
}
