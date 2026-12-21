import "server-only";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { betterAuth } from "better-auth/minimal";
import { nextCookies } from "better-auth/next-js";
import { cache } from "react";
import { AUTH } from "@/app/_constants/auth";
import { SITE } from "@/app/_constants/site";
import { getDb } from "@/app/_server/db";
import { getAuthEnv } from "@/app/_server/env";

const createAuth = () => {
  const env = getAuthEnv();
  return betterAuth({
    appName: SITE.name,
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    database: prismaAdapter(getDb(), { provider: "postgresql" }),
    emailAndPassword: {
      enabled: true,
      autoSignIn: true,
      minPasswordLength: AUTH.minPasswordLength,
      maxPasswordLength: AUTH.maxPasswordLength,
    },
    advanced: { ipAddress: { ipAddressHeaders: ["cf-connecting-ip"] } },
    plugins: [nextCookies()],
  });
};

export const getAuth = cache(createAuth);
