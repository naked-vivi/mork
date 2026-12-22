import { AUTH_ERROR_MESSAGES, AUTH_FALLBACK_MESSAGE, AUTH_RATE_LIMIT_MESSAGE } from "@/app/_constants/auth-errors";

const RATE_LIMITED = 429;

export const authErrorMessage = (error: { code?: string; message?: string; status?: number } | null | undefined): string =>
  error?.status === RATE_LIMITED ? AUTH_RATE_LIMIT_MESSAGE : (error?.code && AUTH_ERROR_MESSAGES[error.code]) || AUTH_FALLBACK_MESSAGE;
