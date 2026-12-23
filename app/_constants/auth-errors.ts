import { AUTH } from "@/app/_constants/auth";

export const PASSWORD_RULE_MESSAGE = `Use at least ${AUTH.minPasswordLength} characters with an uppercase letter, a lowercase letter, a number and a symbol.`;

export const AUTH_ERROR_MESSAGES: Readonly<Record<string, string>> = {
  INVALID_EMAIL_OR_PASSWORD: "That email and password do not match an account.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "An account with this email already exists. Sign in instead.",
  USER_ALREADY_EXISTS: "An account with this email already exists. Sign in instead.",
  PASSWORD_TOO_SHORT: PASSWORD_RULE_MESSAGE,
  PASSWORD_TOO_WEAK: PASSWORD_RULE_MESSAGE,
  PASSWORD_TOO_LONG: "That password is too long.",
  INVALID_EMAIL: "Enter a valid email address.",
  EMAIL_NOT_VERIFIED: "Verify your email address before signing in.",
  INVALID_OTP: "That code is not right. Check the email and try again.",
  OTP_EXPIRED: "That code has expired. Ask for a new one.",
  TOO_MANY_ATTEMPTS: "Too many wrong codes. Ask for a new one.",
  USER_NOT_FOUND: "We could not find an account for that email.",
  INVALID_PASSWORD: "Your current password is not right.",
  CREDENTIAL_ACCOUNT_NOT_FOUND: "This account has no password yet. Add one with the forgot password link.",
  FAILED_TO_UNLINK_LAST_ACCOUNT: "Keep at least one way to sign in. Add a password or connect another account first.",
  SESSION_EXPIRED: "For your safety, sign in again before changing this.",
  SOCIAL_ACCOUNT_ALREADY_LINKED: "That account is already connected.",
  LINKED_ACCOUNT_ALREADY_EXISTS: "That account is already connected.",
};

export const AUTH_RATE_LIMIT_MESSAGE = "Too many tries. Wait a minute and try again.";

export const AUTH_FALLBACK_MESSAGE = "Sign in is unavailable right now. Try again in a moment.";
