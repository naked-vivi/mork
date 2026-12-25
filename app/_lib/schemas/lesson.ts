import { z } from "zod";
import { GENERATION_JOB_STATUSES, PAUSE_MS, SCRIPT_LIMITS, TTS_MODELS, TTS_REQUESTS_PER_BATCH } from "@/app/_constants/generation";
import { DRAFT_LIMITS } from "@/app/_constants/drafting";
import { LESSON_LANGUAGES } from "@/app/_constants/languages";
import { GEMINI_VOICES, SPEAKER_KEYS } from "@/app/_constants/voices";

const voiceNames = GEMINI_VOICES.map((voice) => voice.name) as [string, ...string[]];
const languageCodes = LESSON_LANGUAGES.map((language) => language.code) as [string, ...string[]];
const modelIds = TTS_MODELS.map((model) => model.id) as [GeminiTtsModel, ...GeminiTtsModel[]];

export const speakerKeySchema = z.enum(SPEAKER_KEYS);

export const speakerProfileSchema = z.object({
  key: speakerKeySchema,
  name: z.string().trim().min(1, "Name this speaker.").max(SCRIPT_LIMITS.maxSpeakerNameLength),
  voice: z.enum(voiceNames),
  style: z.string().trim().max(SCRIPT_LIMITS.maxStyleLength),
});

export const scriptLineSchema = z.object({
  id: z.string().min(1),
  speaker: speakerKeySchema,
  text: z.string().trim().min(1, "This line is empty.").max(SCRIPT_LIMITS.maxLineLength),
  romanization: z.string().trim().max(SCRIPT_LIMITS.maxLineLength).optional(),
  translation: z.string().trim().max(SCRIPT_LIMITS.maxLineLength).optional(),
});

export const speakersSchema = z
  .array(speakerProfileSchema)
  .min(SCRIPT_LIMITS.minSpeakers, "Add at least one speaker.")
  .max(SCRIPT_LIMITS.maxSpeakers, `Keep it to ${SCRIPT_LIMITS.maxSpeakers} speakers or fewer.`)
  .refine((speakers) => new Set(speakers.map((speaker) => speaker.key)).size === speakers.length, "Each speaker needs its own slot.");

export const vocabularyNoteSchema = z.object({
  term: z.string().trim().min(1, "Every word needs its text.").max(DRAFT_LIMITS.maxTermLength),
  romanization: z.string().trim().max(DRAFT_LIMITS.maxTermLength),
  meaning: z.string().trim().max(DRAFT_LIMITS.maxTermLength),
});

export const vocabularySchema = z.array(vocabularyNoteSchema).max(DRAFT_LIMITS.maxVocabulary, `Keep the word list to ${DRAFT_LIMITS.maxVocabulary} words.`);

export const lessonScriptSchema = z
  .object({
    title: z.string().trim().min(1, "Give the lesson a title.").max(SCRIPT_LIMITS.maxTitleLength),
    language: z.enum(languageCodes),
    speakers: speakersSchema,
    lines: z.array(scriptLineSchema).min(1, "Add at least one line.").max(SCRIPT_LIMITS.maxLines),
    level: z.string().trim().max(DRAFT_LIMITS.maxLevelLength).optional(),
    summary: z.string().trim().max(DRAFT_LIMITS.maxSummaryLength).optional(),
    vocabulary: vocabularySchema.optional(),
  })
  .refine((script) => script.lines.every((line) => script.speakers.some((speaker) => speaker.key === line.speaker)), {
    message: "Every line needs one of the listed speakers.",
    path: ["lines"],
  });

export const voiceSetVoicesSchema = z
  .array(z.object({ voice: z.enum(voiceNames), style: z.string().max(SCRIPT_LIMITS.maxStyleLength) }))
  .min(SCRIPT_LIMITS.minSpeakers)
  .max(SCRIPT_LIMITS.maxSpeakers);

export const generationJobStatusSchema = z.enum(GENERATION_JOB_STATUSES);

export const ttsModelSchema = z.enum(modelIds);

const pauseMsSchema = z.number().int().min(PAUSE_MS.min).max(PAUSE_MS.max);

export const generationRequestSchema = z.object({
  lessonId: z.string().min(1),
  model: ttsModelSchema,
  pauseMs: pauseMsSchema,
});

export const voiceGroupsSchema = z.object({
  jobId: z.string().min(1),
  groupIds: z.array(z.string().min(1)).min(1).max(TTS_REQUESTS_PER_BATCH),
});

export const finishGenerationSchema = z.object({
  jobId: z.string().min(1),
  pauseMs: pauseMsSchema,
});

export const lineTimingsSchema = z.array(
  z.object({ lineId: z.string().min(1), startMs: z.number().int().nonnegative(), endMs: z.number().int().nonnegative() }),
);

export const lessonSharingSchema = z.object({
  lessonId: z.string().min(1),
  isPublic: z.boolean(),
});

export const userSettingsSchema = z.object({
  defaultLanguage: z.enum(languageCodes),
  showRomanization: z.boolean(),
});
