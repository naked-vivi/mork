import type { Metadata } from "next";
import { LegalDocument } from "@/app/_components/marketing/legal-document";
import { TERMS_OF_SERVICE } from "@/app/_constants/legal";

export const metadata: Metadata = { title: TERMS_OF_SERVICE.title, description: TERMS_OF_SERVICE.intro };

export default function TermsPage() {
  return <LegalDocument content={TERMS_OF_SERVICE} />;
}
