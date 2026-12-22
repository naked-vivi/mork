import type { Metadata } from "next";
import { AUTH } from "@/app/_constants/auth";
import { LegalDocument } from "@/app/_components/marketing/legal-document";
import { PRIVACY_POLICY } from "@/app/_constants/legal";

export const metadata: Metadata = { title: PRIVACY_POLICY.title, description: PRIVACY_POLICY.intro, alternates: { canonical: AUTH.privacyPath } };

export default function PrivacyPage() {
  return <LegalDocument content={PRIVACY_POLICY} />;
}
