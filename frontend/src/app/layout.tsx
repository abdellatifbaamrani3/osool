import type { Metadata } from "next";
import { Suspense } from "react";
import { Aref_Ruqaa, Cairo, Fraunces, Inter } from "next/font/google";
import { ContentProvider } from "@/lib/i18n/client";
import { dirFor } from "@/lib/i18n/config";
import { getServerContent } from "@/lib/i18n/server";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { CartProvider } from "@/components/commerce/CartProvider";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

// French and English only, so not preloaded: Arabic is the default language.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ["arabic"],
  weight: ["700"],
  variable: "--font-aref",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { lang, ui } = await getServerContent();
  const { nameAr, nameEn, tagline } = ui.brand;
  const isArabic = lang === "ar";
  return {
  metadataBase: new URL("https://osool.shop"),
  title: {
    default: `${isArabic ? `${nameAr} | ${nameEn}` : nameEn} — ${tagline}`,
    template: `%s | ${isArabic ? nameAr : nameEn}`,
  },
  description: ui.brand.metaDescription,
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getServerContent();

  return (
    <html
      lang={content.lang}
      dir={dirFor(content.lang)}
      className={`${cairo.variable} ${inter.variable} ${fraunces.variable} ${arefRuqaa.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://api.osool.shop" />
        <link rel="dns-prefetch" href="https://api.osool.shop" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://analytics.tiktok.com" />
        <link rel="dns-prefetch" href="https://sc-static.net" />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <ContentProvider content={content}>
        <AnnouncementBar />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFab />
        <Suspense fallback={null}>
          <AnalyticsProvider />
        </Suspense>
        <CartProvider />
        </ContentProvider>
      </body>
    </html>
  );
}
