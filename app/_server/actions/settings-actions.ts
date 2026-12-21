"use server";

import { revalidatePath } from "next/cache";
import { requireSession } from "@/app/_server/session";
import { saveUserSettings } from "@/app/_server/settings";

export const saveSettingsAction = async (input: UserSettingsInput): Promise<Result<UserSettingsInput>> => {
  const session = await requireSession();
  const result = await saveUserSettings(session.user.id, input);
  if (result.ok) revalidatePath("/settings");
  return result;
};
