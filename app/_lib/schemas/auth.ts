import { z } from "zod";
import { AUTH } from "@/app/_constants/auth";
import { PASSWORD_RULE_MESSAGE } from "@/app/_constants/auth-errors";
import { PASSWORD_PATTERNS } from "@/app/_lib/password";

export const emailField = z.email("Enter a valid email address.").trim().toLowerCase();

const passwordField = PASSWORD_PATTERNS.reduce(
  (schema, pattern) => schema.regex(pattern, PASSWORD_RULE_MESSAGE),
  z.string().min(AUTH.minPasswordLength, PASSWORD_RULE_MESSAGE).max(AUTH.maxPasswordLength, `Keep it under ${AUTH.maxPasswordLength} characters.`),
);

const newPasswordSchema = z.object({
  password: passwordField,
  confirmPassword: z.string().min(1, "Repeat your password."),
});

const passwordsMatch = {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
  when: (payload: { value: unknown }) => newPasswordSchema.safeParse(payload.value).success,
};

const samePassword = ({ password, confirmPassword }: { password: string; confirmPassword: string }) => password === confirmPassword;

export const signInSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Enter your password."),
});

export const signUpSchema = z
  .object({
    firstName: z.string().trim().min(1, "Enter your first name.").max(AUTH.maxNameLength, "Keep it under 60 characters."),
    lastName: z.string().trim().max(AUTH.maxNameLength, "Keep it under 60 characters."),
    email: emailField,
    ...newPasswordSchema.shape,
    acceptTerms: z.boolean().refine((accepted) => accepted, "Accept the Terms of Service and Privacy Policy to continue."),
  })
  .refine(samePassword, passwordsMatch);

export const forgotPasswordSchema = z.object({ email: emailField });

export const otpSchema = z.object({
  otp: z.string().regex(new RegExp(`^\\d{${AUTH.otpLength}}$`), `Enter the ${AUTH.otpLength} digit code.`),
});

export const resetPasswordSchema = newPasswordSchema.refine(samePassword, passwordsMatch);

export const changePasswordSchema = z
  .object({ currentPassword: z.string().min(1, "Enter your current password."), ...newPasswordSchema.shape })
  .refine(samePassword, passwordsMatch);

export const fullName = (firstName: string, lastName: string): string => `${firstName} ${lastName}`.trim();

export const parseEmailParam = (value: unknown): string | null => {
  const parsed = emailField.safeParse(value);
  return parsed.success ? parsed.data : null;
};
