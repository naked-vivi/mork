import "server-only";
import { GENERATION_JOB_STATUSES } from "@/app/_constants/generation";
import { canTransition } from "@/app/_lib/generation-job";
import { getDb } from "@/app/_server/db";
import { checkQuota } from "@/app/_server/quota";

const statusesThatCanBecome = (to: GenerationJobStatus) => GENERATION_JOB_STATUSES.filter((from) => canTransition(from, to));

const timestampsFor = (to: GenerationJobStatus, now: Date) =>
  to === "PROCESSING" ? { startedAt: now } : to === "COMPLETED" || to === "FAILED" ? { finishedAt: now } : {};

export const createGenerationJob = async (userId: string, input: GenerationRequestInput): Promise<Result<{ jobId: string }>> => {
  const quota = await checkQuota(userId);
  if (!quota.ok) return quota;
  const db = getDb();
  const lesson = await db.lesson.findFirst({ where: { id: input.lessonId, userId }, select: { id: true } });
  if (!lesson) return { ok: false, error: { code: "NOT_FOUND", message: "That lesson no longer exists." } };
  const job = await db.generationJob.create({ data: { lessonId: lesson.id, userId, model: input.model }, select: { id: true } });
  return { ok: true, data: { jobId: job.id } };
};

export const transitionGenerationJob = async (
  jobId: string,
  to: GenerationJobStatus,
  details: { readonly audioKey?: string; readonly error?: string } = {},
): Promise<Result<{ status: GenerationJobStatus }>> => {
  const { count } = await getDb().generationJob.updateMany({
    where: { id: jobId, status: { in: statusesThatCanBecome(to) } },
    data: { status: to, ...timestampsFor(to, new Date()), ...details },
  });
  return count === 1
    ? { ok: true, data: { status: to } }
    : { ok: false, error: { code: "BAD_INPUT", message: `Job ${jobId} cannot move to ${to}.` } };
};

export const getGenerationJob = async (userId: string, jobId: string) =>
  getDb().generationJob.findFirst({
    where: { id: jobId, userId },
    select: { id: true, status: true, error: true, audioKey: true, createdAt: true, finishedAt: true },
  });

export const failUnfinishedJobs = async (userId: string, lessonId: string, error: string): Promise<number> => {
  const { count } = await getDb().generationJob.updateMany({
    where: { userId, lessonId, status: { in: statusesThatCanBecome("FAILED") } },
    data: { status: "FAILED", finishedAt: new Date(), error },
  });
  return count;
};

export const getProcessingJob = async (userId: string, jobId: string) =>
  getDb().generationJob.findFirst({
    where: { id: jobId, userId, status: "PROCESSING" },
    select: { id: true, lessonId: true, model: true, createdAt: true },
  });
