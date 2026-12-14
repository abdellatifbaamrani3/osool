"use client";

import { MessageCircle } from "lucide-react";
import { useContent } from "@/lib/i18n/client";
import { whatsappLink } from "@/lib/whatsapp";
import { useCart } from "@/store/cart";

export function WhatsAppFab() {
  const { ui } = useContent();
  const hidden = useCart((s) => s.isCartOpen || s.isCheckoutOpen);

  if (hidden) return null;

  return (
    <a
      href={whatsappLink(ui.whatsapp.prefill)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-lg)] transition-transform hover:scale-105 active:scale-95"
      aria-label={ui.whatsapp.label}
      data-cta="whatsapp-fab"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
