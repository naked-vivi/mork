import { AUTH } from "@/app/_constants/auth";

export const safeRedirectPath = (value: unknown, fallback: string): string =>
  typeof value === "string" && value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\") ? value : fallback;

export const withRedirectParam = (path: string, redirectTo: string): string =>
  redirectTo === AUTH.homePath ? path : `${path}?${AUTH.redirectParam}=${encodeURIComponent(redirectTo)}`;
