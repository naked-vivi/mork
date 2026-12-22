import "server-only";
import { DEFAULT_LANGUAGE } from "@/app/_constants/languages";
import { userSettingsSchema, voiceSetVoicesSchema } from "@/app/_lib/schemas/lesson";
import { getDb } from "@/app/_server/db";

const DEFAULT_SETTINGS: UserSettingsInput = { defaultLanguage: DEFAULT_LANGUAGE, showRomanization: true };

export const getUserSettings = async (userId: string): Promise<UserSettingsInput> => {
  const settings = await getDb().userSettings.findUnique({ where: { userId } });
  return settings ? { defaultLanguage: settings.defaultLanguage, showRomanization: settings.showRomanization } : DEFAULT_SETTINGS;
};

export const saveUserSettings = async (userId: string, input: UserSettingsInput): Promise<Result<UserSettingsInput>> => {
  const parsed = userSettingsSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: { code: "BAD_INPUT", message: "Those settings are not valid." } };
  await getDb().userSettings.upsert({ where: { userId }, create: { userId, ...parsed.data }, update: parsed.data });
  return { ok: true, data: parsed.data };
};

export const listVoiceSets = async (userId: string): Promise<readonly VoiceSetItem[]> => {
  const sets = await getDb().voiceSet.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  return sets.flatMap((set) => {
    const voices = voiceSetVoicesSchema.safeParse(set.voices);
    return voices.success ? [{ id: set.id, name: set.name, voices: voices.data }] : [];
  });
};
