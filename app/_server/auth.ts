import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware, isAPIError } from "better-auth/api";
import { betterAuth } from "better-auth/minimal";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins/email-otp";
import { cache } from "react";
import { AUTH } from "@/app/_constants/auth";
import { SITE } from "@/app/_constants/site";
import { getDb } from "@/app/_server/db";
import { assertEmailConfigured, sendOtpEmail, sendPasswordChangedEmail, sendWelcomeEmail } from "@/app/_server/email";
import { getAuthEnv, getSocialCredentials } from "@/app/_server/env";
import { isStrongPassword } from "@/app/_lib/password";

const runInBackground = (task: Promise<unknown>): void => getCloudflareContext().ctx.waitUntil(task);

const recipientOf = (value: unknown): EmailRecipient | null => {
  if (typeof value !== "object" || value === null || !("user" in value)) return null;
  const { user } = value as { user: unknown };
  if (typeof user !== "object" || user === null) return null;
  const { email, name } = user as { email?: unknown; name?: unknown };
  return typeof email === "string" ? { email, name: typeof name === "string" ? name : "" } : null;
};

const emailOf = (body: unknown): string | null => {
  if (typeof body !== "object" || body === null || !("email" in body)) return null;
  const { email } = body as { email: unknown };
  return typeof email === "string" ? email.trim().toLowerCase() : null;
};

const fieldOf = (body: unknown, field: string): string | null => {
  if (typeof body !== "object" || body === null || !(field in body)) return null;
  const value = (body as Record<string, unknown>)[field];
  return typeof value === "string" ? value : null;
};

const newPasswordOf = (path: string, body: unknown): string | null => {
  const field = AUTH.newPasswordFields[path as keyof typeof AUTH.newPasswordFields];
  return field ? fieldOf(body, field) : null;
};

const createAuth = () => {
  const env = getAuthEnv();
  const social = getSocialCredentials();
  assertEmailConfigured();
  return betterAuth({
    appName: SITE.name,
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: prismaAdapter(getDb(), { provider: "postgresql" }),
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      revokeSessionsOnPasswordReset: true,
      minPasswordLength: AUTH.minPasswordLength,
      maxPasswordLength: AUTH.maxPasswordLength,
      onPasswordReset: async ({ user }) => runInBackground(sendPasswordChangedEmail({ email: user.email, name: user.name })),
    },
    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: true,
      autoSignInAfterVerification: true,
      afterEmailVerification: async (user) => runInBackground(sendWelcomeEmail({ email: user.email, name: user.name })),
    },
    socialProviders: {
      ...(social.google ? { google: { ...social.google, prompt: "select_account" as const } } : {}),
      ...(social.facebook ? { facebook: { ...social.facebook, mapProfileToUser: () => ({ emailVerified: true }) } } : {}),
    },
    account: {
      accountLinking: { enabled: true, trustedProviders: [...AUTH.trustedProviders] },
    },
    databaseHooks: {
      user: {
        create: {
          after: async (user) => {
            if (user.emailVerified) runInBackground(sendWelcomeEmail({ email: user.email, name: user.name }));
          },
        },
      },
    },
    rateLimit: {
      enabled: true,
      storage: "database",
      window: AUTH.rateLimit.window,
      max: AUTH.rateLimit.max,
      customRules: AUTH.rateLimit.rules,
    },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        const newPassword = newPasswordOf(ctx.path, ctx.body);
        if (newPassword !== null && !isStrongPassword(newPassword)) {
          throw new APIError("BAD_REQUEST", { code: "PASSWORD_TOO_WEAK", message: "Password too weak" });
        }
        if (ctx.path !== AUTH.signUpEndpoint) return;
        const email = emailOf(ctx.body);
        if (email && (await ctx.context.internalAdapter.findUserByEmail(email))) {
          throw new APIError("UNPROCESSABLE_ENTITY", { code: "USER_ALREADY_EXISTS", message: "User already exists" });
        }
      }),
      after: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== AUTH.changePasswordEndpoint || isAPIError(ctx.context.returned)) return;
        const recipient = recipientOf(ctx.context.returned) ?? recipientOf(ctx.context.session);
        if (recipient) runInBackground(sendPasswordChangedEmail(recipient));
      }),
    },
    advanced: {
      ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] },
      backgroundTasks: { handler: runInBackground },
    },
    plugins: [
      emailOTP({
        otpLength: AUTH.otpLength,
        expiresIn: AUTH.otpExpiresInSeconds,
        allowedAttempts: AUTH.otpAllowedAttempts,
        storeOTP: "hashed",
        overrideDefaultEmailVerification: true,
        rateLimit: AUTH.otpRateLimit,
        sendVerificationOTP: sendOtpEmail,
      }),
      nextCookies(),
    ],
  });
};

export const getAuth = cache(createAuth);
