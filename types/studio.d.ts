type ScriptEditorState = {
  readonly title: string;
  readonly language: string;
  readonly speakers: readonly SpeakerProfile[];
  readonly lines: readonly ScriptLine[];
  readonly model: GeminiTtsModel;
  readonly pauseMs: number;
  readonly level: string;
  readonly summary: string;
  readonly vocabulary: readonly VocabularyNote[];
};

type ScriptEditorAction =
  | { type: "setTitle"; title: string }
  | { type: "setLanguage"; language: string }
  | { type: "updateSpeaker"; key: SpeakerKey; patch: Partial<Omit<SpeakerProfile, "key">> }
  | { type: "addSpeaker" }
  | { type: "removeSpeaker"; key: SpeakerKey }
  | { type: "addLine"; id: string; speaker: SpeakerKey }
  | { type: "updateLine"; id: string; patch: Partial<Omit<ScriptLine, "id">> }
  | { type: "removeLine"; id: string }
  | { type: "moveLine"; id: string; offset: -1 | 1 }
  | { type: "replaceScript"; lines: readonly ScriptLine[]; speakerNames: readonly string[] }
  | { type: "setModel"; model: GeminiTtsModel }
  | { type: "setPause"; pauseMs: number }
  | { type: "applyDraft"; draft: LessonDraft; lineIds: readonly string[] }
  | { type: "applyLineNotes"; fill: LineNotesFill }
  | { type: "setLevel"; level: string }
  | { type: "setSummary"; summary: string }
  | { type: "addWord" }
  | { type: "updateWord"; index: number; patch: Partial<VocabularyNote> }
  | { type: "removeWord"; index: number };
