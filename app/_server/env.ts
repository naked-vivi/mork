import "server-only";
import { z } from "zod";
import { DAILY_GENERATION_LIMIT } from "@/app/_constants/generation";

const databaseEnvSchema = z.object({
  DATABASE_URL: z.url(),
});

const authEnvSchema = z.object({
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.url(),
});

const storageEnvSchema = z.object({
  R2_ACCOUNT_ID: z.string().min(1),
  R2_ACCESS_KEY_ID: z.string().min(1),
  R2_SECRET_ACCESS_KEY: z.string().min(1),
  R2_BUCKET: z.string().min(1),
  R2_PUBLIC_BASE_URL: z.url(),
});

const geminiEnvSchema = z.object({
  GEMINI_API_KEY: z.string().min(1),
});

const claudeEnvSchema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1),
});

const socialEnvSchema = z.object({
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  FACEBOOK_CLIENT_ID: z.string().optional(),
  FACEBOOK_CLIENT_SECRET: z.string().optional(),
});

const emailEnvSchema = z.object({
  RESEND_API_KEY: z.string().min(1),
  EMAIL_FROM: z.string().min(3),
});

const feedbackEnvSchema = z.object({
  FEEDBACK_REVIEW_EMAIL: z.email().optional().catch(undefined),
});

const quotaEnvSchema = z.object({
  DAILY_GENERATION_LIMIT: z.coerce.number().int().positive().default(DAILY_GENERATION_LIMIT),
});

const readEnv = <T extends z.ZodType>(schema: T, area: string): z.infer<T> => {
  const parsed = schema.safeParse(process.env);
  if (parsed.success) return parsed.data;
  const keys = [...new Set(parsed.error.issues.map((issue) => issue.path.join(".")))].join(", ");
  throw new Error(`Mork ${area} is not configured. Missing or invalid: ${keys}. Copy .env.example to .env.local and fill it in.`);
};

export const getDatabaseEnv = () => readEnv(databaseEnvSchema, "database");
export const getAuthEnv = () => readEnv(authEnvSchema, "auth");
export const getStorageEnv = () => readEnv(storageEnvSchema, "storage");
export const getGeminiEnv = () => readEnv(geminiEnvSchema, "Gemini");
export const getClaudeEnv = () => readEnv(claudeEnvSchema, "Claude");
export const getQuotaEnv = () => readEnv(quotaEnvSchema, "quota");
export const getEmailEnv = () => readEnv(emailEnvSchema, "email");
export const isEmailConfigured = () => emailEnvSchema.safeParse(process.env).success;
export const getFeedbackReviewEmail = (): string | undefined => feedbackEnvSchema.parse(process.env).FEEDBACK_REVIEW_EMAIL;

const configuredPair = (id?: string, secret?: string) => (id && secret ? { clientId: id, clientSecret: secret } : undefined);

export const getSocialCredentials = () => {
  const env = socialEnvSchema.parse(process.env);
  return {
    google: configuredPair(env.GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_SECRET),
    facebook: configuredPair(env.FACEBOOK_CLIENT_ID, env.FACEBOOK_CLIENT_SECRET),
  };
};

export const getEnabledSocialProviders = (): EnabledSocialProviders => {
  const credentials = getSocialCredentials();
  return { google: Boolean(credentials.google), facebook: Boolean(credentials.facebook) };
};
