import type { Metadata } from "next";
import { ThankYouClient } from "@/components/commerce/ThankYouClient";
import { getServerContent } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: (await getServerContent()).ui.thankYou.metaTitle,
    robots: { index: false, follow: false },
  };
}

export default async function ThankYouPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  return <ThankYouClient orderId={orderId} />;
}
