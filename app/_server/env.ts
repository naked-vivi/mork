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
export const getQuotaEnv = () => readEnv(quotaEnvSchema, "quota");
