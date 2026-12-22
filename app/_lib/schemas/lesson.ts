import { z } from "zod";
import { GENERATION_JOB_STATUSES, PAUSE_MS, SCRIPT_LIMITS, TTS_MODELS } from "@/app/_constants/generation";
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

export const lessonScriptSchema = z
  .object({
    title: z.string().trim().min(1, "Give the lesson a title.").max(SCRIPT_LIMITS.maxTitleLength),
    language: z.enum(languageCodes),
    speakers: speakersSchema,
    lines: z.array(scriptLineSchema).min(1, "Add at least one line.").max(SCRIPT_LIMITS.maxLines),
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

export const generationRequestSchema = z.object({
  lessonId: z.string().min(1),
  model: z.enum(modelIds),
  pauseMs: z.number().int().min(PAUSE_MS.min).max(PAUSE_MS.max),
});

export const userSettingsSchema = z.object({
  defaultLanguage: z.enum(languageCodes),
  showRomanization: z.boolean(),
});
