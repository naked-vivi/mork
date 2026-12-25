import "server-only";
import { GENERATION_ERRORS, GENERATION_JOB_MAX_AGE_MS, SEGMENT_FINGERPRINT_LENGTH } from "@/app/_constants/generation";
import { MS_PER_SECOND } from "@/app/_constants/time";
import { sha256Hex } from "@/app/_lib/hash";
import { finishGenerationSchema, generationRequestSchema, ttsModelSchema, voiceGroupsSchema } from "@/app/_lib/schemas/lesson";
import { splitSpeech } from "@/app/_lib/speech-split";
import { lessonAudioKey, lessonSegmentKey, lessonSegmentPrefix } from "@/app/_lib/storage-keys";
import { lineTimings, modelSupportsLanguage, speechFingerprintSource, speechGroups } from "@/app/_lib/tts";
import { stitchWav } from "@/app/_lib/wav";
import { synthesizeSpeech } from "@/app/_server/gemini";
import { createGenerationJob, failUnfinishedJobs, getProcessingJob, transitionGenerationJob } from "@/app/_server/generation-jobs";
import { getOwnedLesson, saveLessonAudio } from "@/app/_server/lessons";
import { audioUrlFor, deleteObjects, listKeysWithPrefix, objectExists, readObject, uploadAudio, uploadSegment } from "@/app/_server/storage";

type StoredGroup = SpeechGroup & { readonly id: string; readonly key: string };

const failure = (code: AppErrorCode, message: string) => ({ ok: false, error: { code, message } }) as const;

const firstIssue = (issues: readonly { message: string }[]) => issues[0]?.message ?? "Check the request.";

const lessonGroups = async (userId: string, lesson: LessonScript & { id: string }, model: GeminiTtsModel): Promise<readonly StoredGroup[]> =>
  Promise.all(
    speechGroups(lesson, model).map(async (group) => {
      const id = (await sha256Hex(speechFingerprintSource(group))).slice(0, SEGMENT_FINGERPRINT_LENGTH);
      return { ...group, id, key: lessonSegmentKey(userId, lesson.id, id) };
    }),
  );

const failJob = async (jobId: string, message: string, code: AppErrorCode = "UPSTREAM_ERROR") => {
  await transitionGenerationJob(jobId, "FAILED", { error: message });
  return failure(code, message);
};

const loadActiveJob = async (userId: string, jobId: string) => {
  const job = await getProcessingJob(userId, jobId);
  if (!job) return failure("NOT_FOUND", GENERATION_ERRORS.notFound);
  if (Date.now() - job.createdAt.getTime() > GENERATION_JOB_MAX_AGE_MS) return failJob(job.id, GENERATION_ERRORS.expired, "BAD_INPUT");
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
  const groups = await lessonGroups(userId, lesson.data, parsed.data.model);
  const stored = new Set(await listKeysWithPrefix(lessonSegmentPrefix(userId, lesson.data.id)));
  return {
    ok: true,
    data: { jobId: job.data.jobId, total: groups.length, pendingGroupIds: groups.filter((group) => !stored.has(group.key)).map((group) => group.id) },
  };
};

const voiceGroup = async (group: StoredGroup): Promise<Result<{ id: string }>> => {
  if (await objectExists(group.key)) return { ok: true, data: { id: group.id } };
  const speech = await synthesizeSpeech(group);
  if (!speech.ok)
    return speech.error.code === "QUOTA_EXCEEDED" ? failure("QUOTA_EXCEEDED", GENERATION_ERRORS.geminiLimit) : failure("UPSTREAM_ERROR", GENERATION_ERRORS.gemini);
  const upload = await uploadSegment(group.key, speech.data);
  return upload.ok ? { ok: true, data: { id: group.id } } : failure("UPSTREAM_ERROR", GENERATION_ERRORS.storage);
};

export const voiceGroups = async (userId: string, input: VoiceGroupsInput): Promise<Result<{ voiced: number }>> => {
  const parsed = voiceGroupsSchema.safeParse(input);
  if (!parsed.success) return failure("BAD_INPUT", firstIssue(parsed.error.issues));
  const active = await loadActiveJob(userId, parsed.data.jobId);
  if (!active.ok) return active;
  const groups = await lessonGroups(userId, active.data.lesson, active.data.model);
  const wanted = groups.filter((group) => parsed.data.groupIds.includes(group.id));
  if (wanted.length !== new Set(parsed.data.groupIds).size) return failJob(active.data.jobId, GENERATION_ERRORS.unvoicedLines);
  const results = await Promise.all(wanted.map(voiceGroup));
  const failed = results.find((result) => !result.ok);
  if (failed && !failed.ok) return failJob(active.data.jobId, failed.error.message, failed.error.code);
  return { ok: true, data: { voiced: wanted.length } };
};

const lineClips = (groups: readonly StoredGroup[], audio: readonly (Uint8Array | null)[]): ReadonlyMap<string, Uint8Array> | null => {
  const split = groups.map((group, index) => {
    const pcm = audio[index];
    const clips = pcm ? splitSpeech(pcm, group.turns.map((turn) => turn.text)) : null;
    return clips && clips.length === group.turns.length ? group.turns.map((turn, turnIndex) => [turn.lineId, clips[turnIndex]] as const) : null;
  });
  if (split.some((entries) => entries === null)) return null;
  return new Map(split.flatMap((entries) => (entries ?? []).flatMap(([lineId, clip]) => (clip ? [[lineId, clip] as const] : []))));
};

export const finishGeneration = async (userId: string, input: FinishGenerationInput): Promise<Result<GeneratedAudio & { lessonId: string }>> => {
  const parsed = finishGenerationSchema.safeParse(input);
  if (!parsed.success) return failure("BAD_INPUT", firstIssue(parsed.error.issues));
  const active = await loadActiveJob(userId, parsed.data.jobId);
  if (!active.ok) return active;
  const { jobId, lesson, model } = active.data;
  const groups = await lessonGroups(userId, lesson, model);
  const clips = lineClips(groups, await Promise.all(groups.map((group) => readObject(group.key))));
  const ordered = lesson.lines.map((line) => clips?.get(line.id)).filter((clip): clip is Uint8Array => Boolean(clip));
  if (!clips || ordered.length !== lesson.lines.length) return failJob(jobId, GENERATION_ERRORS.unvoicedLines);
  const timings = lineTimings(
    lesson.lines.map((line) => line.id),
    ordered.map((clip) => clip.byteLength),
    parsed.data.pauseMs,
  );
  const durationSeconds = Math.round((timings.at(-1)?.endMs ?? 0) / MS_PER_SECOND);
  const audioKey = lessonAudioKey(userId, lesson.id, jobId);
  const upload = await uploadAudio(audioKey, stitchWav(ordered, parsed.data.pauseMs));
  if (!upload.ok) return failJob(jobId, GENERATION_ERRORS.storage);
  const completed = await transitionGenerationJob(jobId, "COMPLETED", { audioKey });
  if (!completed.ok) {
    await deleteObjects([audioKey]);
    return failure("NOT_FOUND", GENERATION_ERRORS.notFound);
  }
  await saveLessonAudio(userId, lesson.id, { audioKey, durationSeconds, lineTimings: timings });
  const inUse = new Set([audioKey, ...groups.map((group) => group.key)]);
  const leftovers = await listKeysWithPrefix(lessonSegmentPrefix(userId, lesson.id)).catch(() => []);
  await deleteObjects([...(lesson.audioKey && lesson.audioKey !== audioKey ? [lesson.audioKey] : []), ...leftovers.filter((key) => !inUse.has(key))]);
  return { ok: true, data: { lessonId: lesson.id, audioUrl: audioUrlFor(audioKey), durationSeconds } };
};
