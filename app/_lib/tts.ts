import { DEFAULT_GLOBAL_STYLE, LANGUAGES_NEEDING_FLASH, STUDIO_AUDIO, TTS_MODELS } from "@/app/_constants/generation";
import { MS_PER_SECOND } from "@/app/_constants/time";
import { GEMINI_VOICES } from "@/app/_constants/voices";
import { pcmDurationSeconds } from "@/app/_lib/wav";

const needsFlash = (language: string): boolean => (LANGUAGES_NEEDING_FLASH as readonly string[]).includes(language);

export const modelSupportsLanguage = (model: GeminiTtsModel, language: string): boolean =>
  !needsFlash(language) || Boolean(TTS_MODELS.find((option) => option.id === model)?.thaiAndBurmese);

export const speechStyle = (speakerStyle: string | undefined): string =>
  [DEFAULT_GLOBAL_STYLE, speakerStyle?.trim()].filter(Boolean).join(", ");

export const lineSpeechRequests = (
  script: Pick<LessonScript, "language" | "speakers" | "lines">,
  model: GeminiTtsModel,
): readonly LineSpeechRequest[] =>
  script.lines.map((line, index) => {
    const speaker = script.speakers.find((candidate) => candidate.key === line.speaker);
    return {
      lineId: line.id,
      lineNumber: index + 1,
      speech: {
        model,
        language: script.language,
        voice: speaker?.voice ?? GEMINI_VOICES[0].name,
        style: speechStyle(speaker?.style),
        text: line.text,
      },
    };
  });

export const speechFingerprintSource = (speech: SpeechRequest): string =>
  JSON.stringify([speech.model, speech.language, speech.voice, speech.style, speech.text]);

export const lineTimings = (lineIds: readonly string[], byteLengths: readonly number[], pauseMs: number): readonly LineTiming[] =>
  lineIds.reduce<{ readonly cursorMs: number; readonly timings: readonly LineTiming[] }>(
    (acc, lineId, index) => {
      const lengthMs = Math.round(pcmDurationSeconds(byteLengths[index] ?? 0) * MS_PER_SECOND);
      const startMs = acc.cursorMs;
      return { cursorMs: startMs + lengthMs + pauseMs, timings: [...acc.timings, { lineId, startMs, endMs: startMs + lengthMs }] };
    },
    { cursorMs: 0, timings: [] },
  ).timings;

export const generationProgressLabel = (progress: AudioGenerationProgress): string =>
  progress.phase === "saving"
    ? STUDIO_AUDIO.saving
    : progress.phase === "joining"
      ? STUDIO_AUDIO.joining
      : STUDIO_AUDIO.voicing(progress.done, progress.total);

export const generationPercent = (progress: AudioGenerationProgress): number =>
  progress.phase === "joining" ? 100 : progress.total === 0 ? 0 : Math.round((progress.done / progress.total) * 100);
