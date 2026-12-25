import "server-only";
import type { z } from "zod";
import { DAILY_DRAFT_LIMIT, DRAFT_ERRORS, DRAFT_LENGTHS, DRAFT_LIMITS, ROMANIZATION_STYLES } from "@/app/_constants/drafting";
import { SCRIPT_LIMITS } from "@/app/_constants/generation";
import { GEMINI_VOICES, SPEAKER_KEYS, defaultSpeakerName } from "@/app/_constants/voices";
import { languageLabel } from "@/app/_lib/labels";
import { quotaWindowStart } from "@/app/_lib/quota";
import { claudeDraftSchema, claudeFillSchema, draftRequestSchema, fillRequestSchema } from "@/app/_lib/schemas/drafting";
import { lessonScriptSchema } from "@/app/_lib/schemas/lesson";
import { askClaudeForJson } from "@/app/_server/claude";
import { getDb } from "@/app/_server/db";

const SYSTEM_PROMPT = [
  "You write short dialogues for language lessons. A teacher plays them to students and the students read along.",
  "Write natural, everyday spoken language that fits the level. Beginner: short sentences and common words. Intermediate: everyday sentences with some variety. Advanced: natural speech with richer vocabulary and common idioms.",
  "Keep each turn to one or two sentences, and use the polite forms and particles a learner should hear in that situation. Give the speakers names that fit the language.",
  "The text of a line is only what the speaker says: no stage directions, sound effects, narration, speaker names or emoji.",
  "Romanize exactly in the style requested. Translate the meaning naturally rather than word by word. Choose word list entries that appear in the dialogue.",
].join("\n");

const failure = (code: AppErrorCode, message: string) => ({ ok: false, error: { code, message } }) as const;

const firstIssue = (issues: readonly { message: string }[]) => issues[0]?.message ?? "Check the request.";

const clip = (text: string, max: number) => text.trim().slice(0, max);

const romanizationRule = (language: string) => ROMANIZATION_STYLES[language] ?? "none: this language is written in Latin script, so leave every romanization empty";

export const getDraftQuota = async (userId: string, now: Date = new Date()): Promise<DraftQuota> => {
  const used = await getDb().draftRequest.count({ where: { userId, createdAt: { gte: quotaWindowStart(now) } } });
  return { remaining: Math.max(0, DAILY_DRAFT_LIMIT - used), limit: DAILY_DRAFT_LIMIT };
};

const recordDraft = async (userId: string, kind: DraftKind): Promise<DraftQuota> => {
  await getDb().draftRequest.create({ data: { userId, kind } });
  return getDraftQuota(userId);
};

const cleanVocabulary = (vocabulary: readonly VocabularyNote[]): readonly VocabularyNote[] =>
  vocabulary
    .map((note) => ({
      term: clip(note.term, DRAFT_LIMITS.maxTermLength),
      romanization: clip(note.romanization, DRAFT_LIMITS.maxTermLength),
      meaning: clip(note.meaning, DRAFT_LIMITS.maxTermLength),
    }))
    .filter((note) => note.term.length > 0)
    .slice(0, DRAFT_LIMITS.maxVocabulary);

const toLessonDraft = (output: z.infer<typeof claudeDraftSchema>, speakerCount: number, fallbackTitle: string): LessonDraft | null => {
  const speakers = output.speakers.slice(0, speakerCount).map((speaker, index) => ({
    name: clip(speaker.name, SCRIPT_LIMITS.maxSpeakerNameLength) || defaultSpeakerName(SPEAKER_KEYS[index] ?? "A"),
    style: clip(speaker.style, SCRIPT_LIMITS.maxStyleLength),
  }));
  if (speakers.length === 0) return null;
  const lines = output.lines
    .map((line) => ({
      speaker: Math.abs(line.speaker) % speakers.length,
      text: clip(line.text, SCRIPT_LIMITS.maxLineLength),
      romanization: clip(line.romanization, SCRIPT_LIMITS.maxLineLength),
      translation: clip(line.translation, SCRIPT_LIMITS.maxLineLength),
    }))
    .filter((line) => line.text.length > 0)
    .slice(0, SCRIPT_LIMITS.maxLines);
  const used = speakers.filter((_, index) => lines.some((line) => line.speaker === index));
  if (lines.length === 0 || used.length === 0) return null;
  return {
    title: clip(output.title, SCRIPT_LIMITS.maxTitleLength) || clip(fallbackTitle, SCRIPT_LIMITS.maxTitleLength),
    summary: clip(output.summary, DRAFT_LIMITS.maxSummaryLength),
    level: "",
    speakers,
    lines,
    vocabulary: cleanVocabulary(output.vocabulary),
  };
};

const fitsLessonScript = (draft: LessonDraft, language: string): boolean =>
  lessonScriptSchema.safeParse({
    title: draft.title,
    language,
    speakers: draft.speakers.map((speaker, index) => ({ key: SPEAKER_KEYS[index], name: speaker.name, voice: GEMINI_VOICES[0].name, style: speaker.style })),
    lines: draft.lines.map((line, index) => ({ id: `draft-${index}`, speaker: SPEAKER_KEYS[line.speaker], text: line.text, romanization: line.romanization, translation: line.translation })),
    summary: draft.summary,
    vocabulary: draft.vocabulary,
  }).success;

export const draftLesson = async (userId: string, input: DraftRequestInput): Promise<Result<{ draft: LessonDraft; quota: DraftQuota }>> => {
  const parsed = draftRequestSchema.safeParse(input);
  if (!parsed.success) return failure("BAD_INPUT", firstIssue(parsed.error.issues));
  const quota = await getDraftQuota(userId);
  if (quota.remaining <= 0) return failure("QUOTA_EXCEEDED", DRAFT_ERRORS.quota(quota.limit));
  const request = parsed.data;
  const lineCount = DRAFT_LENGTHS.find((length) => length.id === request.length)?.lines ?? DRAFT_LENGTHS[1].lines;
  const prompt = [
    `Lesson language: ${languageLabel(request.language)}`,
    `Translation language: ${languageLabel(request.translationLanguage)}`,
    `Romanization: ${romanizationRule(request.language)}`,
    `Level: ${request.level}`,
    `Speakers: exactly ${request.speakerCount}, and every speaker has at least one line`,
    `Length: about ${lineCount} lines`,
    `Word list: ${DRAFT_LIMITS.minDraftVocabulary} to ${DRAFT_LIMITS.maxDraftVocabulary} entries`,
    `<topic>${request.topic}</topic>`,
    "Write the dialogue for this topic.",
  ].join("\n");
  const output = await askClaudeForJson({ schema: claudeDraftSchema, system: SYSTEM_PROMPT, prompt });
  if (!output.ok) return output;
  const draft = toLessonDraft(output.data, request.speakerCount, request.topic);
  const withLevel = draft ? { ...draft, level: request.level } : null;
  if (!withLevel || !fitsLessonScript(withLevel, request.language)) return failure("UPSTREAM_ERROR", DRAFT_ERRORS.invalid);
  return { ok: true, data: { draft: withLevel, quota: await recordDraft(userId, "draft") } };
};

export const fillLineNotes = async (userId: string, input: FillRequestInput): Promise<Result<{ fill: LineNotesFill; quota: DraftQuota }>> => {
  const parsed = fillRequestSchema.safeParse(input);
  if (!parsed.success) return failure("BAD_INPUT", parsed.error.issues[0]?.path[0] === "lines" ? DRAFT_ERRORS.noLines : firstIssue(parsed.error.issues));
  const quota = await getDraftQuota(userId);
  if (quota.remaining <= 0) return failure("QUOTA_EXCEEDED", DRAFT_ERRORS.quota(quota.limit));
  const request = parsed.data;
  const nameOf = (key: SpeakerKey) => request.speakers.find((speaker) => speaker.key === key)?.name || defaultSpeakerName(key);
  const prompt = [
    `Lesson language: ${languageLabel(request.language)}`,
    `Translation language: ${languageLabel(request.translationLanguage)}`,
    `Romanization: ${romanizationRule(request.language)}`,
    `Word list: ${DRAFT_LIMITS.minDraftVocabulary} to ${DRAFT_LIMITS.maxDraftVocabulary} entries`,
    "<dialogue>",
    ...request.lines.map((line, index) => `${index}. ${nameOf(line.speaker)}: ${line.text}`),
    "</dialogue>",
    "The teacher wrote this dialogue. Give the romanization and translation of every line by its number without changing any text, then a summary and a word list.",
  ].join("\n");
  const output = await askClaudeForJson({ schema: claudeFillSchema, system: SYSTEM_PROMPT, prompt });
  if (!output.ok) return output;
  const notes = output.data.lines.flatMap((note) => {
    const line = request.lines[note.index];
    return line
      ? [{ lineId: line.id, romanization: clip(note.romanization, SCRIPT_LIMITS.maxLineLength), translation: clip(note.translation, SCRIPT_LIMITS.maxLineLength) }]
      : [];
  });
  if (notes.length === 0) return failure("UPSTREAM_ERROR", DRAFT_ERRORS.invalid);
  const fill = { notes, summary: clip(output.data.summary, DRAFT_LIMITS.maxSummaryLength), vocabulary: cleanVocabulary(output.data.vocabulary) };
  return { ok: true, data: { fill, quota: await recordDraft(userId, "fill") } };
};
