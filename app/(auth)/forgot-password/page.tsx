import type { Metadata } from "next";
import { AuthStepPage } from "@/app/_components/auth/auth-step-page";
import { ForgotPasswordForm } from "@/app/_components/auth/forgot-password-form";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_STEPS } from "@/app/_constants/auth-page";
import { parseEmailParam } from "@/app/_lib/schemas/auth";

export const metadata: Metadata = { title: AUTH_STEPS.forgotPassword.title };

export default async function ForgotPasswordPage({ searchParams }: PageProps<"/forgot-password">) {
  const email = parseEmailParam((await searchParams)[AUTH.emailParam]) ?? "";
  return (
    <AuthStepPage step="forgotPassword">
      <ForgotPasswordForm defaultEmail={email} />
    </AuthStepPage>
  );
}
