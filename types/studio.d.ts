type ScriptEditorState = {
  readonly title: string;
  readonly language: string;
  readonly speakers: readonly SpeakerProfile[];
  readonly lines: readonly ScriptLine[];
  readonly model: GeminiTtsModel;
  readonly pauseMs: number;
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
  | { type: "setPause"; pauseMs: number };
