import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthStepPage } from "@/app/_components/auth/auth-step-page";
import { ResetPasswordForm } from "@/app/_components/auth/reset-password-form";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_STEPS } from "@/app/_constants/auth-page";
import { SEO } from "@/app/_constants/seo";
import { parseEmailParam } from "@/app/_lib/schemas/auth";

export const metadata: Metadata = { title: AUTH_STEPS.resetPassword.title, robots: SEO.noIndex };

export default async function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  const email = parseEmailParam((await searchParams)[AUTH.emailParam]);
  if (!email) redirect(AUTH.forgotPasswordPath);
  return (
    <AuthStepPage step="resetPassword" email={email}>
      <ResetPasswordForm email={email} />
    </AuthStepPage>
  );
}
