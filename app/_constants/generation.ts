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
  maxSpeakers: 4,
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

export const LANGUAGES_NEEDING_FLASH = ["th", "my"] as const;

export const GEMINI_API_VERSION = "v1beta";

export const TTS_OUTPUT_MIME_TYPE = "audio/l16";

export const TTS_VOICES_PER_REQUEST = 2;

export const TTS_MAX_LINES_PER_REQUEST = 30;

export const TTS_REQUESTS_PER_BATCH = 2;

export const TTS_REQUEST_TIMEOUT_MS = 180_000;

export const SPEECH_SPLIT = {
  frameMs: 10,
  silenceRatio: 0.03,
  minSpeechLoudness: 200,
  loudPercentile: 0.95,
  minGapMs: 50,
  mergeBlipMs: 80,
  gapScoreCapMs: 600,
  gapWeight: 2,
  distanceWeight: 1.5,
  minLineFraction: 0.4,
  extraCharsPerLine: 4,
  edgePaddingMs: 40,
} as const;

export const TTS_RETRY = {
  attempts: 3,
  baseDelayMs: 1_000,
  retryableStatuses: [408, 429, 500, 502, 503, 504],
} as const;

export const GENERATION_JOB_MAX_AGE_MS = 30 * 60 * 1_000;

export const SEGMENT_FINGERPRINT_LENGTH = 32;

export const GENERATION_ERRORS = {
  notFound: "That generation is no longer running. Start it again.",
  expired: "This generation took too long and stopped. Start it again.",
  modelLanguage: "Flash-Lite cannot speak Thai or Burmese. Switch the model to Flash.",
  replaced: "Replaced by a newer generation.",
  unvoicedLines: "Some parts are not voiced yet. Generate again to finish them.",
  gemini: "Gemini could not voice this dialogue. Try again in a minute.",
  geminiLimit: "Gemini's usage limit for Mork is used up for now. Parts already voiced are kept. Try again later.",
  storage: "Could not save the audio. Try again.",
  connection: "Lost the connection while generating. Parts already voiced are kept, so generating again picks up where it stopped.",
} as const;

export const STUDIO_AUDIO = {
  title: "Audio",
  generate: "Generate audio",
  regenerate: "Generate again",
  saving: "Saving the script",
  voicing: "Voicing the dialogue",
  voicingChanged: "Voicing what changed",
  joining: "Joining the lines",
  note: "Uses one of today's generations. Each pair of speakers is voiced together, and parts you have not changed are reused.",
  latest: "Latest audio",
  player: "Play the generated lesson audio",
  done: "Audio is ready.",
} as const;
