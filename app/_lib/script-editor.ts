import { DEFAULT_TTS_MODEL, PAUSE_MS, SCRIPT_LIMITS } from "@/app/_constants/generation";
import { DEFAULT_LANGUAGE } from "@/app/_constants/languages";
import { DEFAULT_SPEAKERS, GEMINI_VOICES, SPEAKER_KEYS, defaultSpeakerName } from "@/app/_constants/voices";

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

const unusedVoice = (speakers: readonly SpeakerProfile[]): string =>
  GEMINI_VOICES.find((voice) => !speakers.some((speaker) => speaker.voice === voice.name))?.name ?? GEMINI_VOICES[0].name;

const newSpeaker = (speakers: readonly SpeakerProfile[], key: SpeakerKey, name?: string): SpeakerProfile => ({
  key,
  name: name ?? defaultSpeakerName(key),
  voice: unusedVoice(speakers),
  style: "",
});

const appendSpeaker = (speakers: readonly SpeakerProfile[], name?: string): readonly SpeakerProfile[] => {
  const key = SPEAKER_KEYS.find((candidate) => !speakers.some((speaker) => speaker.key === candidate));
  return key && speakers.length < SCRIPT_LIMITS.maxSpeakers ? [...speakers, newSpeaker(speakers, key, name)] : speakers;
};

const castFor = (speakers: readonly SpeakerProfile[], names: readonly string[]): readonly SpeakerProfile[] =>
  names.reduce<readonly SpeakerProfile[]>(
    (cast, name, index) => (speakers[index] ? [...cast, { ...speakers[index], key: SPEAKER_KEYS[index], name }] : [...cast, newSpeaker(cast, SPEAKER_KEYS[index], name)]),
    [],
  );

export const speakerInUse = (lines: readonly ScriptLine[], key: SpeakerKey): boolean => lines.some((line) => line.speaker === key);

export const canAddSpeaker = (speakers: readonly SpeakerProfile[]): boolean => speakers.length < SCRIPT_LIMITS.maxSpeakers;

export const canRemoveSpeaker = (state: Pick<ScriptEditorState, "speakers" | "lines">, key: SpeakerKey): boolean =>
  state.speakers.length > SCRIPT_LIMITS.minSpeakers && !speakerInUse(state.lines, key);

export const scriptEditorReducer = (state: ScriptEditorState, action: ScriptEditorAction): ScriptEditorState => {
  switch (action.type) {
    case "setTitle":
      return { ...state, title: action.title };
    case "setLanguage":
      return { ...state, language: action.language };
    case "updateSpeaker":
      return { ...state, speakers: state.speakers.map((speaker) => (speaker.key === action.key ? { ...speaker, ...action.patch } : speaker)) };
    case "addSpeaker":
      return { ...state, speakers: appendSpeaker(state.speakers) };
    case "removeSpeaker":
      return canRemoveSpeaker(state, action.key) ? { ...state, speakers: state.speakers.filter((speaker) => speaker.key !== action.key) } : state;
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
      return { ...state, lines: action.lines, speakers: castFor(state.speakers, action.speakerNames) };
    case "setModel":
      return { ...state, model: action.model };
    case "setPause":
      return { ...state, pauseMs: action.pauseMs };
  }
};

export const speakerAfter = (speakers: readonly SpeakerProfile[], key: SpeakerKey | undefined): SpeakerKey => {
  const index = speakers.findIndex((speaker) => speaker.key === key);
  return speakers[(index + 1) % speakers.length]?.key ?? SPEAKER_KEYS[0];
};

export const nextSpeaker = (state: Pick<ScriptEditorState, "speakers" | "lines">): SpeakerKey =>
  state.lines.length === 0 ? (state.speakers[0]?.key ?? SPEAKER_KEYS[0]) : speakerAfter(state.speakers, state.lines.at(-1)?.speaker);

export const toLessonInput = (state: ScriptEditorState): LessonScriptInput => ({
  title: state.title,
  language: state.language,
  speakers: state.speakers.map((speaker) => ({ ...speaker })),
  lines: state.lines.map((line) => ({ ...line })),
});
