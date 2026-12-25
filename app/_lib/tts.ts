import {
  DEFAULT_GLOBAL_STYLE,
  LANGUAGES_NEEDING_FLASH,
  STUDIO_AUDIO,
  TTS_MAX_LINES_PER_REQUEST,
  TTS_MODELS,
  TTS_VOICES_PER_REQUEST,
} from "@/app/_constants/generation";
import { MS_PER_SECOND } from "@/app/_constants/time";
import { GEMINI_VOICES } from "@/app/_constants/voices";
import { chunk } from "@/app/_lib/array";
import { pcmDurationSeconds } from "@/app/_lib/wav";

const needsFlash = (language: string): boolean => (LANGUAGES_NEEDING_FLASH as readonly string[]).includes(language);

export const modelSupportsLanguage = (model: GeminiTtsModel, language: string): boolean =>
  !needsFlash(language) || Boolean(TTS_MODELS.find((option) => option.id === model)?.thaiAndBurmese);

export const speechStyle = (speakerStyle: string | undefined): string =>
  [DEFAULT_GLOBAL_STYLE, speakerStyle?.trim()].filter(Boolean).join(", ");

export const speechGroups = (script: Pick<LessonScript, "language" | "speakers" | "lines">, model: GeminiTtsModel): readonly SpeechGroup[] => {
  const speaking = script.speakers.filter((speaker) => script.lines.some((line) => line.speaker === speaker.key));
  return chunk(speaking, TTS_VOICES_PER_REQUEST).flatMap((pair) => {
    const turns = script.lines.flatMap((line) => {
      const speaker = pair.find((candidate) => candidate.key === line.speaker);
      return speaker ? [{ lineId: line.id, speaker: speaker.key, style: speechStyle(speaker.style), text: line.text }] : [];
    });
    const voices = pair.map((speaker) => ({ label: speaker.key, voice: speaker.voice || GEMINI_VOICES[0].name }));
    return chunk(turns, TTS_MAX_LINES_PER_REQUEST).map((part) => ({ model, language: script.language, voices, turns: part }));
  });
};

export const speechFingerprintSource = (group: SpeechGroup): string =>
  JSON.stringify([
    group.model,
    group.language,
    group.voices.map((voice) => [voice.label, voice.voice]),
    group.turns.map((turn) => [turn.speaker, turn.style, turn.text]),
  ]);

export const lineTimings = (lineIds: readonly string[], byteLengths: readonly number[], pauseMs: number): readonly LineTiming[] =>
  lineIds.reduce<{ readonly cursorMs: number; readonly timings: readonly LineTiming[] }>(
    (acc, lineId, index) => {
      const lengthMs = Math.round(pcmDurationSeconds(byteLengths[index] ?? 0) * MS_PER_SECOND);
      const startMs = acc.cursorMs;
      return { cursorMs: startMs + lengthMs + pauseMs, timings: [...acc.timings, { lineId, startMs, endMs: startMs + lengthMs }] };
    },
    { cursorMs: 0, timings: [] },
  ).timings;

export const generationProgressLabel = (progress: AudioGenerationProgress): string => {
  if (progress.phase === "saving") return STUDIO_AUDIO.saving;
  if (progress.phase === "joining") return STUDIO_AUDIO.joining;
  return progress.done > 0 ? STUDIO_AUDIO.voicingChanged : STUDIO_AUDIO.voicing;
};

export const generationPercent = (progress: AudioGenerationProgress): number => {
  const steps = progress.total + 1;
  if (progress.phase === "joining") return Math.round(((progress.total + 0.5) / steps) * 100);
  if (progress.phase === "voicing") return Math.round(((progress.done + 0.5) / steps) * 100);
  return 0;
};
