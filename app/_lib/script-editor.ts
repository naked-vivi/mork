import { DEFAULT_TTS_MODEL, PAUSE_MS } from "@/app/_constants/generation";
import { DEFAULT_LANGUAGE } from "@/app/_constants/languages";
import { DEFAULT_SPEAKERS } from "@/app/_constants/voices";

export const createEditorState = (script?: Partial<LessonScript>): ScriptEditorState => ({
  title: script?.title ?? "",
  language: script?.language ?? DEFAULT_LANGUAGE,
  speakers: script?.speakers ?? DEFAULT_SPEAKERS,
  lines: script?.lines ?? [],
  model: DEFAULT_TTS_MODEL,
  pauseMs: PAUSE_MS.default,
});

const moveItem = <T,>(items: readonly T[], from: number, to: number): readonly T[] => {
  if (from < 0 || to < 0 || to >= items.length) return items;
  const without = items.filter((_, index) => index !== from);
  return [...without.slice(0, to), items[from], ...without.slice(to)];
};

const renameSpeakers = (
  speakers: readonly [SpeakerProfile, SpeakerProfile],
  names: readonly string[],
): readonly [SpeakerProfile, SpeakerProfile] => [
  { ...speakers[0], name: names[0] ?? speakers[0].name },
  { ...speakers[1], name: names[1] ?? speakers[1].name },
];

export const scriptEditorReducer = (state: ScriptEditorState, action: ScriptEditorAction): ScriptEditorState => {
  switch (action.type) {
    case "setTitle":
      return { ...state, title: action.title };
    case "setLanguage":
      return { ...state, language: action.language };
    case "updateSpeaker":
      return {
        ...state,
        speakers: [
          state.speakers[0].key === action.key ? { ...state.speakers[0], ...action.patch } : state.speakers[0],
          state.speakers[1].key === action.key ? { ...state.speakers[1], ...action.patch } : state.speakers[1],
        ],
      };
    case "addLine":
      return { ...state, lines: [...state.lines, { id: action.id, speaker: action.speaker, text: "" }] };
    case "updateLine":
      return { ...state, lines: state.lines.map((line) => (line.id === action.id ? { ...line, ...action.patch } : line)) };
    case "removeLine":
      return { ...state, lines: state.lines.filter((line) => line.id !== action.id) };
    case "moveLine": {
      const index = state.lines.findIndex((line) => line.id === action.id);
      return { ...state, lines: moveItem(state.lines, index, index + action.offset) };
    }
    case "replaceScript":
      return { ...state, lines: action.lines, speakers: renameSpeakers(state.speakers, action.speakerNames) };
    case "setModel":
      return { ...state, model: action.model };
    case "setPause":
      return { ...state, pauseMs: action.pauseMs };
  }
};

export const nextSpeaker = (lines: readonly ScriptLine[]): SpeakerKey => (lines.at(-1)?.speaker === "A" ? "B" : "A");

export const toLessonInput = (state: ScriptEditorState): LessonScriptInput => ({
  title: state.title,
  language: state.language,
  speakers: [state.speakers[0], state.speakers[1]],
  lines: state.lines.map((line) => ({ ...line })),
});
