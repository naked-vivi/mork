import { z } from "zod";
import { AUTH } from "@/app/_constants/auth";

const emailField = z.email("Enter a valid email address.").trim().toLowerCase();

export const signInSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Enter your password."),
});

export const signUpSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(AUTH.maxNameLength, "Keep your name under 60 characters."),
  email: emailField,
  password: z
    .string()
    .min(AUTH.minPasswordLength, `Use at least ${AUTH.minPasswordLength} characters.`)
    .max(AUTH.maxPasswordLength, `Keep it under ${AUTH.maxPasswordLength} characters.`),
});
