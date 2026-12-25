import "server-only";
import { z } from "zod";
import { DEMO_LESSON } from "@/app/_constants/demo-lesson";
import { demoAudioKey, lessonKeyPrefix } from "@/app/_lib/storage-keys";
import { lessonScriptSchema, lessonSharingSchema, lineTimingsSchema, scriptLineSchema, speakersSchema } from "@/app/_lib/schemas/lesson";
import { createLessonSlug } from "@/app/_lib/slug";
import { getDb } from "@/app/_server/db";
import { audioUrlFor, deleteObjects, listKeysWithPrefix } from "@/app/_server/storage";

const SLUG_SUFFIX_LENGTH = 6;

const vocabularySchema = z.array(z.object({ term: z.string(), romanization: z.string(), meaning: z.string() }));

const storedScriptSchema = z.object({
  speakers: speakersSchema,
  lines: z.array(scriptLineSchema),
  vocabulary: vocabularySchema,
});

const notFound = { ok: false, error: { code: "NOT_FOUND", message: "That lesson no longer exists." } } as const;

export const listLessons = async (userId: string, query: string): Promise<readonly LessonListItem[]> => {
  const lessons = await getDb().lesson.findMany({
    where: { userId, ...(query ? { title: { contains: query, mode: "insensitive" as const } } : {}) },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      language: true,
      lines: true,
      durationSeconds: true,
      isPublic: true,
      updatedAt: true,
      generationJobs: { orderBy: { createdAt: "desc" }, take: 1, select: { status: true } },
    },
  });
  return lessons.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    language: lesson.language,
    lineCount: Array.isArray(lesson.lines) ? lesson.lines.length : 0,
    durationSeconds: lesson.durationSeconds,
    status: lesson.generationJobs[0]?.status ?? null,
    isPublic: lesson.isPublic,
    updatedAt: lesson.updatedAt,
  }));
};

type OwnedLesson = LessonScript &
  LessonNotes & {
  readonly id: string;
  readonly slug: string;
  readonly isPublic: boolean;
  readonly audioKey: string | null;
  readonly durationSeconds: number | null;
};

export const getOwnedLesson = async (userId: string, lessonId: string): Promise<Result<OwnedLesson>> => {
  const lesson = await getDb().lesson.findFirst({ where: { id: lessonId, userId } });
  if (!lesson) return notFound;
  const stored = storedScriptSchema.safeParse({ speakers: lesson.speakers, lines: lesson.lines, vocabulary: lesson.vocabulary });
  if (!stored.success) return { ok: false, error: { code: "BAD_INPUT", message: "This lesson's script could not be read." } };
  return {
    ok: true,
    data: {
      id: lesson.id,
      slug: lesson.slug,
      isPublic: lesson.isPublic,
      title: lesson.title,
      language: lesson.language,
      audioKey: lesson.audioKey,
      durationSeconds: lesson.durationSeconds,
      level: lesson.level ?? "",
      summary: lesson.summary ?? "",
      ...stored.data,
    },
  };
};

export const lessonAudioOf = (lesson: Pick<OwnedLesson, "audioKey" | "durationSeconds">): LessonAudio => ({
  audioUrl: lesson.audioKey ? audioUrlFor(lesson.audioKey) : null,
  durationSeconds: lesson.durationSeconds,
});

export const saveLessonAudio = async (
  userId: string,
  lessonId: string,
  audio: { readonly audioKey: string; readonly durationSeconds: number; readonly lineTimings: readonly LineTiming[] },
): Promise<boolean> => {
  const { count } = await getDb().lesson.updateMany({
    where: { id: lessonId, userId },
    data: { audioKey: audio.audioKey, durationSeconds: audio.durationSeconds, lineTimings: lineTimingsSchema.parse(audio.lineTimings) },
  });
  return count === 1;
};

export const getDemoLesson = (): PublicLesson => ({ ...DEMO_LESSON, audioUrl: audioUrlFor(demoAudioKey(DEMO_LESSON.slug)) });

export const getPublicLesson = async (slug: string): Promise<PublicLesson | null> => {
  const lesson = await getDb().lesson.findFirst({ where: { slug, isPublic: true } });
  if (!lesson) return null;
  const stored = storedScriptSchema.safeParse({ speakers: lesson.speakers, lines: lesson.lines, vocabulary: lesson.vocabulary });
  if (!stored.success) return null;
  return {
    slug: lesson.slug,
    title: lesson.title,
    language: lesson.language,
    level: lesson.level ?? "",
    summary: lesson.summary ?? "",
    audioUrl: lesson.audioKey ? audioUrlFor(lesson.audioKey) : null,
    durationSeconds: lesson.durationSeconds,
    lineTimings: lineTimingsSchema.safeParse(lesson.lineTimings).data ?? [],
    ...stored.data,
  };
};

export const saveLessonDraft = async (userId: string, input: LessonScriptInput, lessonId?: string): Promise<Result<{ id: string }>> => {
  const parsed = lessonScriptSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: { code: "BAD_INPUT", message: parsed.error.issues[0]?.message ?? "Check the script." } };
  const db = getDb();
  const data = {
    title: parsed.data.title,
    language: parsed.data.language,
    speakers: parsed.data.speakers,
    lines: parsed.data.lines,
    level: parsed.data.level || null,
    summary: parsed.data.summary || null,
    vocabulary: parsed.data.vocabulary ?? [],
  };
  if (lessonId) {
    const { count } = await db.lesson.updateMany({ where: { id: lessonId, userId }, data });
    return count === 1 ? { ok: true, data: { id: lessonId } } : notFound;
  }
  const slug = createLessonSlug(parsed.data.title, crypto.randomUUID().slice(0, SLUG_SUFFIX_LENGTH));
  const lesson = await db.lesson.create({ data: { ...data, userId, slug }, select: { id: true } });
  return { ok: true, data: { id: lesson.id } };
};

export const setLessonSharing = async (userId: string, input: LessonSharingInput): Promise<Result<{ isPublic: boolean }>> => {
  const parsed = lessonSharingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: { code: "BAD_INPUT", message: "Check the sharing request." } };
  const { count } = await getDb().lesson.updateMany({ where: { id: parsed.data.lessonId, userId }, data: { isPublic: parsed.data.isPublic } });
  return count === 1 ? { ok: true, data: { isPublic: parsed.data.isPublic } } : notFound;
};

export const deleteLesson = async (userId: string, lessonId: string): Promise<Result<{ audioRemoved: boolean }>> => {
  const db = getDb();
  const lesson = await db.lesson.findFirst({
    where: { id: lessonId, userId },
    select: { id: true, audioKey: true, generationJobs: { select: { audioKey: true } } },
  });
  if (!lesson) return notFound;
  const storedKeys = [lesson.audioKey, ...lesson.generationJobs.map((job) => job.audioKey)].filter((key): key is string => Boolean(key));
  await db.lesson.delete({ where: { id: lesson.id } });
  const orphanKeys = await listKeysWithPrefix(lessonKeyPrefix(userId, lesson.id)).catch(() => []);
  const removal = await deleteObjects([...new Set([...storedKeys, ...orphanKeys])]).catch(() => ({ ok: false }));
  return { ok: true, data: { audioRemoved: removal.ok } };
};
