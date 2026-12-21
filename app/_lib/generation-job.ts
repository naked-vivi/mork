import { GENERATION_JOB_TRANSITIONS } from "@/app/_constants/generation";

export const canTransition = (from: GenerationJobStatus, to: GenerationJobStatus): boolean =>
  GENERATION_JOB_TRANSITIONS[from].includes(to);

export const isJobFinished = (status: GenerationJobStatus): boolean => status === "COMPLETED" || status === "FAILED";

export const countsTowardQuota = (status: GenerationJobStatus): boolean => status !== "FAILED";
