import { z } from "zod";
import { AUTH } from "@/app/_constants/auth";

const storedResetCodeSchema = z.object({ email: z.string(), otp: z.string() });

const parseJson = (raw: string | null): unknown => {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const storeResetCode = (email: string, otp: string): void => {
  sessionStorage.setItem(AUTH.resetCodeStorageKey, JSON.stringify({ email, otp }));
};

export const readResetCode = (email: string): string | null => {
  const stored = storedResetCodeSchema.safeParse(parseJson(sessionStorage.getItem(AUTH.resetCodeStorageKey)));
  return stored.success && stored.data.email === email ? stored.data.otp : null;
};

export const clearResetCode = (): void => {
  sessionStorage.removeItem(AUTH.resetCodeStorageKey);
};
