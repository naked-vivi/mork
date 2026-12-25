import { z } from "zod";
import { DRAFT_LENGTHS, DRAFT_LEVELS, DRAFT_LIMITS } from "@/app/_constants/drafting";
import { SCRIPT_LIMITS } from "@/app/_constants/generation";
import { LESSON_LANGUAGES } from "@/app/_constants/languages";
import { speakerKeySchema } from "@/app/_lib/schemas/lesson";

const languageCodes = LESSON_LANGUAGES.map((language) => language.code) as [string, ...string[]];
const lengthIds = DRAFT_LENGTHS.map((length) => length.id) as [string, ...string[]];

export const draftRequestSchema = z.object({
  topic: z
    .string()
    .trim()
    .min(DRAFT_LIMITS.minTopicLength, "Describe what happens in the dialogue.")
    .max(DRAFT_LIMITS.maxTopicLength, `Keep the topic under ${DRAFT_LIMITS.maxTopicLength} characters.`),
  level: z.enum(DRAFT_LEVELS),
  speakerCount: z.number().int().min(SCRIPT_LIMITS.minSpeakers).max(SCRIPT_LIMITS.maxSpeakers),
  length: z.enum(lengthIds),
  language: z.enum(languageCodes),
  translationLanguage: z.enum(languageCodes),
});

export const fillRequestSchema = z.object({
  language: z.enum(languageCodes),
  translationLanguage: z.enum(languageCodes),
  speakers: z.array(z.object({ key: speakerKeySchema, name: z.string().trim().max(SCRIPT_LIMITS.maxSpeakerNameLength) })).max(SCRIPT_LIMITS.maxSpeakers),
  lines: z
    .array(z.object({ id: z.string().min(1), speaker: speakerKeySchema, text: z.string().trim().min(1).max(SCRIPT_LIMITS.maxLineLength) }))
    .min(1)
    .max(SCRIPT_LIMITS.maxLines),
});

const claudeVocabularySchema = z.array(
  z.object({
    term: z.string().describe("A word or short phrase from the dialogue, in the lesson language"),
    romanization: z.string().describe("How to say it in the requested romanization, or an empty string for languages written in Latin script"),
    meaning: z.string().describe("Its meaning in the translation language"),
  }),
);

export const claudeDraftSchema = z.object({
  title: z.string().describe("A short lesson title in the lesson language"),
  summary: z.string().describe("One or two sentences in the translation language saying what happens"),
  speakers: z
    .array(z.object({ name: z.string().describe("A natural first name for this language"), style: z.string().describe("A short delivery note, for example friendly barista, slow and clear") }))
    .describe("Exactly the requested number of speakers"),
  lines: z
    .array(
      z.object({
        speaker: z.number().int().describe("Index into speakers, starting at 0"),
        text: z.string().describe("What the speaker says, in the lesson language, one turn"),
        romanization: z.string().describe("How to say the text in the requested romanization, or an empty string for languages written in Latin script"),
        translation: z.string().describe("The meaning in the translation language"),
      }),
    )
    .describe("The dialogue turns in order"),
  vocabulary: claudeVocabularySchema.describe("Useful words from the dialogue"),
});

export const claudeFillSchema = z.object({
  lines: z
    .array(
      z.object({
        index: z.number().int().describe("The line's number from the request, starting at 0"),
        romanization: z.string().describe("How to say the line in the requested romanization, or an empty string for languages written in Latin script"),
        translation: z.string().describe("The meaning in the translation language"),
      }),
    )
    .describe("One entry for every line in the request"),
  summary: z.string().describe("One or two sentences in the translation language saying what happens"),
  vocabulary: claudeVocabularySchema.describe("Useful words from the dialogue"),
});
