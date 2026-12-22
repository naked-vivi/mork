import { AuthSection } from "@/app/_components/auth/auth-section";
import { AUTH } from "@/app/_constants/auth";
import { SOCIAL_ERROR_MESSAGE } from "@/app/_constants/auth-page";
import { safeRedirectPath } from "@/app/_lib/redirect";
import { getEnabledSocialProviders } from "@/app/_server/env";

type AuthRouteProps = {
  mode: AuthMode;
  searchParams: Record<string, string | string[] | undefined>;
};

export function AuthRoute({ mode, searchParams }: AuthRouteProps) {
  return (
    <AuthSection
      initialMode={mode}
      redirectTo={safeRedirectPath(searchParams[AUTH.redirectParam], AUTH.homePath)}
      socialProviders={getEnabledSocialProviders()}
      initialError={searchParams[AUTH.errorParam] ? SOCIAL_ERROR_MESSAGE : null}
    />
  );
}
