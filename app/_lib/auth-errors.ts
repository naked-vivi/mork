import { AUTH_ERROR_MESSAGES, AUTH_FALLBACK_MESSAGE } from "@/app/_constants/auth-errors";

export const authErrorMessage = (error: { code?: string; message?: string } | null | undefined): string =>
  (error?.code && AUTH_ERROR_MESSAGES[error.code]) || AUTH_FALLBACK_MESSAGE;
