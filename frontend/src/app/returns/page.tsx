import { LegalPage, legalMetadata } from "@/components/sections/LegalPage";

export const generateMetadata = () => legalMetadata("returns");

export default function ReturnsPage() {
  return <LegalPage doc="returns" />;
}
