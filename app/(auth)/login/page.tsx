import type { Metadata } from "next";
import { AuthCard } from "@/app/_components/auth/auth-card";
import { SignInForm } from "@/app/_components/auth/sign-in-form";
import { AUTH } from "@/app/_constants/auth";
import { safeRedirectPath, withRedirectParam } from "@/app/_lib/redirect";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const redirectTo = safeRedirectPath((await searchParams)[AUTH.redirectParam], AUTH.homePath);
  const registerHref = withRedirectParam(AUTH.registerPath, redirectTo);
  return (
    <AuthCard
      title="Sign in to mork"
      description="Your lessons, voices and daily generation quota live here."
      footerText="New to mork?"
      footerLinkLabel="Create an account"
      footerHref={registerHref}
    >
      <SignInForm redirectTo={redirectTo} />
    </AuthCard>
  );
}
