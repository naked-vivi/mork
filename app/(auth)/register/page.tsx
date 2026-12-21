import type { Metadata } from "next";
import { AuthCard } from "@/app/_components/auth/auth-card";
import { SignUpForm } from "@/app/_components/auth/sign-up-form";
import { AUTH } from "@/app/_constants/auth";
import { safeRedirectPath, withRedirectParam } from "@/app/_lib/redirect";

export const metadata: Metadata = { title: "Create account" };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const redirectTo = safeRedirectPath((await searchParams)[AUTH.redirectParam], AUTH.homePath);
  const loginHref = withRedirectParam(AUTH.loginPath, redirectTo);
  return (
    <AuthCard
      title="Create your account"
      description="One account keeps your scripts, voice pairs and generated lessons together."
      footerText="Already have an account?"
      footerLinkLabel="Sign in"
      footerHref={loginHref}
    >
      <SignUpForm redirectTo={redirectTo} />
    </AuthCard>
  );
}
