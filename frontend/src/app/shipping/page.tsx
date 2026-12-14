import { LegalPage, legalMetadata } from "@/components/sections/LegalPage";

export const generateMetadata = () => legalMetadata("shipping");

export default function ShippingPage() {
  return <LegalPage doc="shipping" />;
}
