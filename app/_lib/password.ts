import { AUTH } from "@/app/_constants/auth";

export const PASSWORD_PATTERNS: readonly RegExp[] = [/[A-Z]/, /[a-z]/, /\d/, /[^A-Za-z0-9\s]/];

export const isStrongPassword = (value: string): boolean =>
  value.length >= AUTH.minPasswordLength && value.length <= AUTH.maxPasswordLength && PASSWORD_PATTERNS.every((pattern) => pattern.test(value));
