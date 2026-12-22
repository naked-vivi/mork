import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthStepPage } from "@/app/_components/auth/auth-step-page";
import { OtpForm } from "@/app/_components/auth/otp-form";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_STEPS } from "@/app/_constants/auth-page";
import { SEO } from "@/app/_constants/seo";
import { safeRedirectPath } from "@/app/_lib/redirect";
import { parseEmailParam } from "@/app/_lib/schemas/auth";

export const metadata: Metadata = { title: AUTH_STEPS.verifyEmail.title, robots: SEO.noIndex };

export default async function VerifyEmailPage({ searchParams }: PageProps<"/verify-email">) {
  const params = await searchParams;
  const email = parseEmailParam(params[AUTH.emailParam]);
  if (!email) redirect(AUTH.loginPath);
  return (
    <AuthStepPage step="verifyEmail" email={email}>
      <OtpForm purpose="email-verification" email={email} redirectTo={safeRedirectPath(params[AUTH.redirectParam], AUTH.homePath)} />
    </AuthStepPage>
  );
}
