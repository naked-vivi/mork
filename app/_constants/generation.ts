export const AUDIO_FORMAT = {
  sampleRate: 24_000,
  channels: 1,
  bitsPerSample: 16,
} as const;

export const AUDIO_FORMAT_LABEL = ["24 kHz", "mono"] as const;

export const WAV_HEADER_BYTES = 44;

export const PAUSE_MS = {
  default: 400,
  min: 0,
  max: 2_000,
  step: 100,
} as const;

export const SCRIPT_LIMITS = {
  minSpeakers: 1,
  maxSpeakers: 8,
  maxLines: 60,
  maxLineLength: 500,
  maxTitleLength: 120,
  maxStyleLength: 160,
  maxSpeakerNameLength: 40,
} as const;

export const DAILY_GENERATION_LIMIT = 20;

export const QUOTA_UTC_OFFSET_MINUTES = 7 * 60;

export const GENERATION_JOB_STATUSES = ["PENDING", "PROCESSING", "COMPLETED", "FAILED"] as const satisfies readonly GenerationJobStatus[];

export const GENERATION_JOB_TRANSITIONS: Readonly<Record<GenerationJobStatus, readonly GenerationJobStatus[]>> = {
  PENDING: ["PROCESSING", "FAILED"],
  PROCESSING: ["COMPLETED", "FAILED"],
  COMPLETED: [],
  FAILED: ["PENDING"],
};

export const JOB_STATUS_LABELS: Readonly<Record<GenerationJobStatus, string>> = {
  PENDING: "Queued",
  PROCESSING: "Generating",
  COMPLETED: "Ready",
  FAILED: "Failed",
};

export const TTS_MODELS: readonly { id: GeminiTtsModel; label: string; note: string; thaiAndBurmese: boolean }[] = [
  { id: "gemini-3.8-flash-tts", label: "Flash", note: "Best fidelity, 130+ languages", thaiAndBurmese: true },
  { id: "gemini-3.8-flash-lite-tts", label: "Flash-Lite", note: "Faster, 100+ languages, no Thai or Burmese", thaiAndBurmese: false },
];

export const DEFAULT_TTS_MODEL: GeminiTtsModel = "gemini-3.8-flash-tts";

export const DEFAULT_GLOBAL_STYLE = "speak slowly and clearly, natural, for language learners";
