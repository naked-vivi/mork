type SpeakerKey = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";

type GenerationJobStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";

type GeminiTtsModel = "gemini-3.8-flash-tts" | "gemini-3.8-flash-lite-tts";

type GeminiVoice = {
  readonly name: string;
  readonly style: string;
};

type SpeakerProfile = {
  readonly key: SpeakerKey;
  readonly name: string;
  readonly voice: string;
  readonly style: string;
};

type ScriptLine = {
  readonly id: string;
  readonly speaker: SpeakerKey;
  readonly text: string;
  readonly romanization?: string;
  readonly translation?: string;
};

type LessonScript = {
  readonly title: string;
  readonly language: string;
  readonly speakers: readonly SpeakerProfile[];
  readonly lines: readonly ScriptLine[];
};

type PublicLesson = LessonScript & {
  readonly slug: string;
  readonly level: string;
  readonly summary: string;
  readonly audioUrl: string | null;
  readonly durationSeconds: number | null;
  readonly vocabulary: readonly VocabularyNote[];
};

type VocabularyNote = {
  readonly term: string;
  readonly romanization: string;
  readonly meaning: string;
};

type LessonListItem = {
  readonly id: string;
  readonly title: string;
  readonly language: string;
  readonly lineCount: number;
  readonly durationSeconds: number | null;
  readonly status: GenerationJobStatus | null;
  readonly updatedAt: Date;
};

type DailyQuota = {
  readonly used: number;
  readonly limit: number;
  readonly remaining: number;
  readonly resetsAt: Date;
};

type VoiceSetVoice = {
  readonly voice: string;
  readonly style: string;
};

type VoiceSetItem = {
  readonly id: string;
  readonly name: string;
  readonly voices: readonly VoiceSetVoice[];
};
