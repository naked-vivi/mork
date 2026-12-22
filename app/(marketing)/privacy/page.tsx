import type { Metadata } from "next";
import { LegalDocument } from "@/app/_components/marketing/legal-document";
import { PRIVACY_POLICY } from "@/app/_constants/legal";

export const metadata: Metadata = { title: PRIVACY_POLICY.title, description: PRIVACY_POLICY.intro };

export default function PrivacyPage() {
  return <LegalDocument content={PRIVACY_POLICY} />;
}
