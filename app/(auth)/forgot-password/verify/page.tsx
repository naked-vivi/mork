import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthStepPage } from "@/app/_components/auth/auth-step-page";
import { OtpForm } from "@/app/_components/auth/otp-form";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_STEPS } from "@/app/_constants/auth-page";
import { SEO } from "@/app/_constants/seo";
import { parseEmailParam } from "@/app/_lib/schemas/auth";

export const metadata: Metadata = { title: AUTH_STEPS.verifyReset.title, robots: SEO.noIndex };

export default async function VerifyResetCodePage({ searchParams }: PageProps<"/forgot-password/verify">) {
  const email = parseEmailParam((await searchParams)[AUTH.emailParam]);
  if (!email) redirect(AUTH.forgotPasswordPath);
  return (
    <AuthStepPage step="verifyReset" email={email}>
      <OtpForm purpose="forget-password" email={email} redirectTo={AUTH.homePath} />
    </AuthStepPage>
  );
}
