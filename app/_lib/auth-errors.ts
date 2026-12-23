import { AUTH_ERROR_MESSAGES, AUTH_FALLBACK_MESSAGE, AUTH_RATE_LIMIT_MESSAGE } from "@/app/_constants/auth-errors";
import { SOCIAL_ERROR_MESSAGE, SOCIAL_ERROR_MESSAGES } from "@/app/_constants/auth-page";

const RATE_LIMITED = 429;

export const authErrorMessage = (error: { code?: string; message?: string; status?: number } | null | undefined): string =>
  error?.status === RATE_LIMITED ? AUTH_RATE_LIMIT_MESSAGE : (error?.code && AUTH_ERROR_MESSAGES[error.code]) || AUTH_FALLBACK_MESSAGE;

export const socialErrorMessage = (value: unknown): string | null => {
  const code = Array.isArray(value) ? value.at(-1) : value;
  return typeof code === "string" && code.length > 0 ? (SOCIAL_ERROR_MESSAGES[code] ?? SOCIAL_ERROR_MESSAGE) : null;
};
