import { DRAFT_LIMITS } from "@/app/_constants/drafting";
import { DEFAULT_TTS_MODEL, PAUSE_MS, SCRIPT_LIMITS } from "@/app/_constants/generation";
import { DEFAULT_LANGUAGE } from "@/app/_constants/languages";
import { DEFAULT_SPEAKERS, GEMINI_VOICES, SPEAKER_KEYS, defaultSpeakerName } from "@/app/_constants/voices";

export const createEditorState = (script?: Partial<LessonScript & LessonNotes>): ScriptEditorState => ({
  title: script?.title ?? "",
  language: script?.language ?? DEFAULT_LANGUAGE,
  speakers: script?.speakers ?? DEFAULT_SPEAKERS,
  lines: script?.lines ?? [],
  model: DEFAULT_TTS_MODEL,
  pauseMs: PAUSE_MS.default,
  level: script?.level ?? "",
  summary: script?.summary ?? "",
  vocabulary: script?.vocabulary ?? [],
});

const EMPTY_WORD: VocabularyNote = { term: "", romanization: "", meaning: "" };

const optionalText = (text: string): string | undefined => (text.trim() ? text : undefined);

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

const draftCast = (speakers: readonly SpeakerProfile[], draft: readonly DraftSpeaker[]): readonly SpeakerProfile[] =>
  draft.reduce<readonly SpeakerProfile[]>((cast, speaker, index) => {
    const key = SPEAKER_KEYS[index];
    if (!key) return cast;
    const voice = speakers[index]?.voice ?? unusedVoice(cast);
    return [...cast, { key, name: speaker.name, voice, style: speaker.style }];
  }, []);

const draftLines = (draft: LessonDraft, lineIds: readonly string[]): readonly ScriptLine[] =>
  draft.lines.flatMap((line, index) => {
    const id = lineIds[index];
    const speaker = SPEAKER_KEYS[line.speaker];
    return id && speaker ? [{ id, speaker, text: line.text, romanization: optionalText(line.romanization), translation: optionalText(line.translation) }] : [];
  });

const withNotes = (lines: readonly ScriptLine[], notes: readonly LineNote[]): readonly ScriptLine[] =>
  lines.map((line) => {
    const note = notes.find((candidate) => candidate.lineId === line.id);
    if (!note) return line;
    return {
      ...line,
      romanization: line.romanization?.trim() ? line.romanization : optionalText(note.romanization),
      translation: line.translation?.trim() ? line.translation : optionalText(note.translation),
    };
  });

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
    case "applyDraft":
      return {
        ...state,
        title: action.draft.title,
        speakers: draftCast(state.speakers, action.draft.speakers),
        lines: draftLines(action.draft, action.lineIds),
        level: action.draft.level,
        summary: action.draft.summary,
        vocabulary: action.draft.vocabulary,
      };
    case "applyLineNotes":
      return {
        ...state,
        lines: withNotes(state.lines, action.fill.notes),
        summary: state.summary.trim() ? state.summary : action.fill.summary,
        vocabulary: state.vocabulary.length > 0 ? state.vocabulary : action.fill.vocabulary,
      };
    case "setLevel":
      return { ...state, level: action.level };
    case "setSummary":
      return { ...state, summary: action.summary };
    case "addWord":
      return state.vocabulary.length < DRAFT_LIMITS.maxVocabulary ? { ...state, vocabulary: [...state.vocabulary, EMPTY_WORD] } : state;
    case "updateWord":
      return { ...state, vocabulary: state.vocabulary.map((word, index) => (index === action.index ? { ...word, ...action.patch } : word)) };
    case "removeWord":
      return { ...state, vocabulary: state.vocabulary.filter((_, index) => index !== action.index) };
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
  level: state.level,
  summary: state.summary,
  vocabulary: state.vocabulary.filter((word) => word.term.trim().length > 0).map((word) => ({ ...word })),
});
