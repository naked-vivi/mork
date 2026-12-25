type SpeakerKey = "A" | "B" | "C" | "D";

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
  readonly lineTimings: readonly LineTiming[];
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
  readonly isPublic: boolean;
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

type LineTiming = {
  readonly lineId: string;
  readonly startMs: number;
  readonly endMs: number;
};

type LessonAudio = {
  readonly audioUrl: string | null;
  readonly durationSeconds: number | null;
};

type SpeechVoice = {
  readonly label: string;
  readonly voice: string;
};

type SpeechTurn = {
  readonly lineId: string;
  readonly speaker: string;
  readonly style: string;
  readonly text: string;
};

type SpeechGroup = {
  readonly model: GeminiTtsModel;
  readonly language: string;
  readonly voices: readonly SpeechVoice[];
  readonly turns: readonly SpeechTurn[];
};

type GenerationPlan = {
  readonly jobId: string;
  readonly total: number;
  readonly pendingGroupIds: readonly string[];
};

type GeneratedAudio = {
  readonly audioUrl: string;
  readonly durationSeconds: number;
};

type AudioGenerationProgress = {
  readonly phase: "idle" | "saving" | "voicing" | "joining";
  readonly done: number;
  readonly total: number;
};

type LessonNotes = {
  readonly level: string;
  readonly summary: string;
  readonly vocabulary: readonly VocabularyNote[];
};

type DraftSpeaker = {
  readonly name: string;
  readonly style: string;
};

type DraftLine = {
  readonly speaker: number;
  readonly text: string;
  readonly romanization: string;
  readonly translation: string;
};

type LessonDraft = LessonNotes & {
  readonly title: string;
  readonly speakers: readonly DraftSpeaker[];
  readonly lines: readonly DraftLine[];
};

type LineNote = {
  readonly lineId: string;
  readonly romanization: string;
  readonly translation: string;
};

type LineNotesFill = {
  readonly notes: readonly LineNote[];
  readonly summary: string;
  readonly vocabulary: readonly VocabularyNote[];
};

type DraftKind = "draft" | "fill";

type DraftQuota = {
  readonly remaining: number;
  readonly limit: number;
};

type FeedbackStatus = "pending" | "published";

type OwnFeedback = Omit<FeedbackInput, "consent"> & {
  readonly status: FeedbackStatus;
};

type ReviewItem = {
  readonly id: string;
  readonly quote: string;
  readonly lang: string;
  readonly rating: number | null;
  readonly name: string;
  readonly role: string;
  readonly email: string | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
  readonly publishedAt: Date | null;
};
