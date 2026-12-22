import { AUTH } from "@/app/_constants/auth";

export const safeRedirectPath = (value: unknown, fallback: string): string =>
  typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\") ? value : fallback;

export const withRedirectParam = (path: string, redirectTo: string): string =>
  redirectTo === AUTH.homePath ? path : `${path}?${AUTH.redirectParam}=${encodeURIComponent(redirectTo)}`;

export const authStepHref = (path: string, email: string, redirectTo: string = AUTH.homePath): string => {
  const params = new URLSearchParams({ [AUTH.emailParam]: email });
  if (redirectTo !== AUTH.homePath) params.set(AUTH.redirectParam, redirectTo);
  return `${path}?${params.toString()}`;
};
