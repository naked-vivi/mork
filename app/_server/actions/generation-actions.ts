"use server";

import { revalidatePath } from "next/cache";
import { finishGeneration, startGeneration, voiceGroups } from "@/app/_server/generation";
import { requireSession } from "@/app/_server/session";

export const startGenerationAction = async (input: GenerationRequestInput): Promise<Result<GenerationPlan>> => {
  const session = await requireSession();
  return startGeneration(session.user.id, input);
};

export const voiceGroupsAction = async (input: VoiceGroupsInput): Promise<Result<{ voiced: number }>> => {
  const session = await requireSession();
  return voiceGroups(session.user.id, input);
};

export const finishGenerationAction = async (input: FinishGenerationInput): Promise<Result<GeneratedAudio>> => {
  const session = await requireSession();
  const result = await finishGeneration(session.user.id, input);
  if (!result.ok) return result;
  revalidatePath("/dashboard");
  revalidatePath(`/studio/${result.data.lessonId}`);
  return { ok: true, data: { audioUrl: result.data.audioUrl, durationSeconds: result.data.durationSeconds } };
};
