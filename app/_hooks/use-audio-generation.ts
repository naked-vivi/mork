"use client";

import { useState } from "react";
import { GENERATION_ERRORS, TTS_REQUESTS_PER_BATCH } from "@/app/_constants/generation";
import { chunk } from "@/app/_lib/array";
import { finishGenerationAction, startGenerationAction, voiceGroupsAction } from "@/app/_server/actions/generation-actions";

const IDLE: AudioGenerationProgress = { phase: "idle", done: 0, total: 0 };

type GenerateOptions = {
  readonly save: () => Promise<string | null>;
  readonly model: GeminiTtsModel;
  readonly pauseMs: number;
};

export const useAudioGeneration = () => {
  const [progress, setProgress] = useState<AudioGenerationProgress>(IDLE);

  const voiceAll = async (jobId: string, pendingGroupIds: readonly string[], total: number): Promise<Result<number>> =>
    chunk(pendingGroupIds, TTS_REQUESTS_PER_BATCH).reduce<Promise<Result<number>>>(
      async (previous, groupIds) => {
        const sofar = await previous;
        if (!sofar.ok) return sofar;
        const step = await voiceGroupsAction({ jobId, groupIds });
        if (!step.ok) return step;
        const done = sofar.data + groupIds.length;
        setProgress({ phase: "voicing", done, total });
        return { ok: true, data: done };
      },
      Promise.resolve({ ok: true, data: total - pendingGroupIds.length }),
    );

  const run = async ({ save, model, pauseMs }: GenerateOptions): Promise<Result<GeneratedAudio & { lessonId: string }> | null> => {
    setProgress({ phase: "saving", done: 0, total: 0 });
    const lessonId = await save();
    if (!lessonId) return null;
    const plan = await startGenerationAction({ lessonId, model, pauseMs });
    if (!plan.ok) return plan;
    const { jobId, pendingGroupIds, total } = plan.data;
    setProgress({ phase: "voicing", done: total - pendingGroupIds.length, total });
    const voiced = await voiceAll(jobId, pendingGroupIds, total);
    if (!voiced.ok) return voiced;
    setProgress({ phase: "joining", done: total, total });
    const audio = await finishGenerationAction({ jobId, pauseMs });
    return audio.ok ? { ok: true, data: { ...audio.data, lessonId } } : audio;
  };

  const generate = async (options: GenerateOptions): Promise<Result<GeneratedAudio & { lessonId: string }> | null> => {
    try {
      return await run(options);
    } catch {
      return { ok: false, error: { code: "UPSTREAM_ERROR", message: GENERATION_ERRORS.connection } };
    } finally {
      setProgress(IDLE);
    }
  };

  return { progress, isGenerating: progress.phase !== "idle", generate };
};
