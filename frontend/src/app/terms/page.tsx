import { LegalPage, legalMetadata } from "@/components/sections/LegalPage";

export const generateMetadata = () => legalMetadata("terms");

export default function TermsPage() {
  return <LegalPage doc="terms" />;
}
