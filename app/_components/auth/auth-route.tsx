import { redirect } from "next/navigation";
import { AuthSection } from "@/app/_components/auth/auth-section";
import { AUTH } from "@/app/_constants/auth";
import { socialErrorMessage } from "@/app/_lib/auth-errors";
import { safeRedirectPath } from "@/app/_lib/redirect";
import { getEnabledSocialProviders } from "@/app/_server/env";
import { getSession } from "@/app/_server/session";

type AuthRouteProps = {
  mode: AuthMode;
  searchParams: Record<string, string | string[] | undefined>;
};

export async function AuthRoute({ mode, searchParams }: AuthRouteProps) {
  const redirectTo = safeRedirectPath(searchParams[AUTH.redirectParam], AUTH.homePath);
  if (await getSession()) redirect(redirectTo);
  return (
    <AuthSection
      initialMode={mode}
      redirectTo={redirectTo}
      socialProviders={getEnabledSocialProviders()}
      initialError={socialErrorMessage(searchParams[AUTH.errorParam])}
    />
  );
}
