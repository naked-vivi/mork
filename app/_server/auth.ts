import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { betterAuth } from "better-auth/minimal";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins/email-otp";
import { cache } from "react";
import { AUTH } from "@/app/_constants/auth";
import { SITE } from "@/app/_constants/site";
import { getDb } from "@/app/_server/db";
import { assertEmailConfigured, sendOtpEmail } from "@/app/_server/email";
import { getAuthEnv, getSocialCredentials } from "@/app/_server/env";

const runInBackground = (task: Promise<unknown>): void => getCloudflareContext().ctx.waitUntil(task);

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
    },
    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: true,
      autoSignInAfterVerification: true,
    },
    socialProviders: {
      ...(social.google ? { google: social.google } : {}),
      ...(social.facebook ? { facebook: social.facebook } : {}),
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
