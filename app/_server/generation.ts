import "server-only";
import { GENERATION_ERRORS, GENERATION_JOB_MAX_AGE_MS, SEGMENT_FINGERPRINT_LENGTH } from "@/app/_constants/generation";
import { MS_PER_SECOND } from "@/app/_constants/time";
import { sha256Hex } from "@/app/_lib/hash";
import { finishGenerationSchema, generationRequestSchema, ttsModelSchema, voiceLinesSchema } from "@/app/_lib/schemas/lesson";
import { lessonAudioKey, lessonSegmentKey, lessonSegmentPrefix } from "@/app/_lib/storage-keys";
import { lineSpeechRequests, lineTimings, modelSupportsLanguage, speechFingerprintSource } from "@/app/_lib/tts";
import { stitchWav } from "@/app/_lib/wav";
import { synthesizeSpeech } from "@/app/_server/gemini";
import { createGenerationJob, failUnfinishedJobs, getProcessingJob, transitionGenerationJob } from "@/app/_server/generation-jobs";
import { getOwnedLesson, saveLessonAudio } from "@/app/_server/lessons";
import { audioUrlFor, deleteObjects, listKeysWithPrefix, objectExists, readObject, uploadAudio, uploadSegment } from "@/app/_server/storage";

type LineSegment = LineSpeechRequest & { readonly key: string };

const failure = (code: AppErrorCode, message: string) => ({ ok: false, error: { code, message } }) as const;

const firstIssue = (issues: readonly { message: string }[]) => issues[0]?.message ?? "Check the request.";

const lineSegments = async (userId: string, lesson: LessonScript & { id: string }, model: GeminiTtsModel): Promise<readonly LineSegment[]> =>
  Promise.all(
    lineSpeechRequests(lesson, model).map(async (request) => {
      const fingerprint = (await sha256Hex(speechFingerprintSource(request.speech))).slice(0, SEGMENT_FINGERPRINT_LENGTH);
      return { ...request, key: lessonSegmentKey(userId, lesson.id, fingerprint) };
    }),
  );

const failJob = async (jobId: string, message: string) => {
  await transitionGenerationJob(jobId, "FAILED", { error: message });
  return failure("UPSTREAM_ERROR", message);
};

const loadActiveJob = async (userId: string, jobId: string) => {
  const job = await getProcessingJob(userId, jobId);
  if (!job) return failure("NOT_FOUND", GENERATION_ERRORS.notFound);
  if (Date.now() - job.createdAt.getTime() > GENERATION_JOB_MAX_AGE_MS) {
    await transitionGenerationJob(job.id, "FAILED", { error: GENERATION_ERRORS.expired });
    return failure("BAD_INPUT", GENERATION_ERRORS.expired);
  }
  const model = ttsModelSchema.safeParse(job.model);
  if (!model.success) return failJob(job.id, GENERATION_ERRORS.notFound);
  const lesson = await getOwnedLesson(userId, job.lessonId);
  if (!lesson.ok) return failJob(job.id, lesson.error.message);
  return { ok: true, data: { jobId: job.id, model: model.data, lesson: lesson.data } } as const;
};

export const startGeneration = async (userId: string, input: GenerationRequestInput): Promise<Result<GenerationPlan>> => {
  const parsed = generationRequestSchema.safeParse(input);
  if (!parsed.success) return failure("BAD_INPUT", firstIssue(parsed.error.issues));
  const lesson = await getOwnedLesson(userId, parsed.data.lessonId);
  if (!lesson.ok) return lesson;
  if (!modelSupportsLanguage(parsed.data.model, lesson.data.language)) return failure("BAD_INPUT", GENERATION_ERRORS.modelLanguage);
  await failUnfinishedJobs(userId, lesson.data.id, GENERATION_ERRORS.replaced);
  const job = await createGenerationJob(userId, parsed.data);
  if (!job.ok) return job;
  const started = await transitionGenerationJob(job.data.jobId, "PROCESSING");
  if (!started.ok) return started;
  const segments = await lineSegments(userId, lesson.data, parsed.data.model);
  const stored = new Set(await listKeysWithPrefix(lessonSegmentPrefix(userId, lesson.data.id)));
  return {
    ok: true,
    data: {
      jobId: job.data.jobId,
      total: segments.length,
      pendingLineIds: segments.filter((segment) => !stored.has(segment.key)).map((segment) => segment.lineId),
    },
  };
};

const voiceSegment = async (segment: LineSegment): Promise<Result<{ lineId: string }>> => {
  if (await objectExists(segment.key)) return { ok: true, data: { lineId: segment.lineId } };
  const speech = await synthesizeSpeech(segment.speech);
  if (!speech.ok)
    return speech.error.code === "QUOTA_EXCEEDED"
      ? failure("QUOTA_EXCEEDED", GENERATION_ERRORS.geminiLimit)
      : failure("UPSTREAM_ERROR", GENERATION_ERRORS.gemini(segment.lineNumber));
  const upload = await uploadSegment(segment.key, speech.data);
  return upload.ok ? { ok: true, data: { lineId: segment.lineId } } : failure("UPSTREAM_ERROR", GENERATION_ERRORS.storage);
};

export const voiceLines = async (userId: string, input: VoiceLinesInput): Promise<Result<{ voiced: number }>> => {
  const parsed = voiceLinesSchema.safeParse(input);
  if (!parsed.success) return failure("BAD_INPUT", firstIssue(parsed.error.issues));
  const active = await loadActiveJob(userId, parsed.data.jobId);
  if (!active.ok) return active;
  const segments = await lineSegments(userId, active.data.lesson, active.data.model);
  const wanted = segments.filter((segment) => parsed.data.lineIds.includes(segment.lineId));
  if (wanted.length !== new Set(parsed.data.lineIds).size) return failJob(active.data.jobId, GENERATION_ERRORS.unvoicedLines);
  const results = await Promise.all(wanted.map(voiceSegment));
  const failed = results.find((result) => !result.ok);
  if (failed && !failed.ok) return failJob(active.data.jobId, failed.error.message);
  return { ok: true, data: { voiced: wanted.length } };
};

export const finishGeneration = async (userId: string, input: FinishGenerationInput): Promise<Result<GeneratedAudio & { lessonId: string }>> => {
  const parsed = finishGenerationSchema.safeParse(input);
  if (!parsed.success) return failure("BAD_INPUT", firstIssue(parsed.error.issues));
  const active = await loadActiveJob(userId, parsed.data.jobId);
  if (!active.ok) return active;
  const { jobId, lesson, model } = active.data;
  const segments = await lineSegments(userId, lesson, model);
  const pcm = await Promise.all(segments.map((segment) => readObject(segment.key)));
  const voiced = pcm.filter((segment): segment is Uint8Array => segment !== null);
  if (voiced.length !== segments.length) return failJob(jobId, GENERATION_ERRORS.unvoicedLines);
  const timings = lineTimings(
    segments.map((segment) => segment.lineId),
    voiced.map((segment) => segment.byteLength),
    parsed.data.pauseMs,
  );
  const durationSeconds = Math.round((timings.at(-1)?.endMs ?? 0) / MS_PER_SECOND);
  const audioKey = lessonAudioKey(userId, lesson.id, jobId);
  const upload = await uploadAudio(audioKey, stitchWav(voiced, parsed.data.pauseMs));
  if (!upload.ok) return failJob(jobId, GENERATION_ERRORS.storage);
  const completed = await transitionGenerationJob(jobId, "COMPLETED", { audioKey });
  if (!completed.ok) {
    await deleteObjects([audioKey]);
    return failure("NOT_FOUND", GENERATION_ERRORS.notFound);
  }
  await saveLessonAudio(userId, lesson.id, { audioKey, durationSeconds, lineTimings: timings });
  const inUse = new Set([audioKey, ...segments.map((segment) => segment.key)]);
  const leftovers = await listKeysWithPrefix(lessonSegmentPrefix(userId, lesson.id)).catch(() => []);
  await deleteObjects([...(lesson.audioKey && lesson.audioKey !== audioKey ? [lesson.audioKey] : []), ...leftovers.filter((key) => !inUse.has(key))]);
  return { ok: true, data: { lessonId: lesson.id, audioUrl: audioUrlFor(audioKey), durationSeconds } };
};
