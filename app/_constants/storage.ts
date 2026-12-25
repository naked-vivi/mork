export const STORAGE_PREFIX = {
  lessons: "lessons",
  voices: "voices",
  demo: "demo",
} as const;

export const AUDIO_CONTENT_TYPE = "audio/wav";

export const PCM_CONTENT_TYPE = "audio/L16;rate=24000;channels=1";

export const SEGMENTS_FOLDER = "segments";

export const SEGMENT_EXTENSION = "pcm";

export const R2_DELETE_BATCH_SIZE = 1_000;
