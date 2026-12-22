import { SCRIPT_LIMITS } from "@/app/_constants/generation";
import { SPEAKER_KEYS } from "@/app/_constants/voices";

type ParsedTurn = { readonly name: string; readonly text: string };

type ParseState = { readonly turns: readonly ParsedTurn[]; readonly error: string | null };

const TURN_PATTERN = /^\s*([^:：]{1,30}?)\s*[:：]\s*(.+?)\s*$/;
const STYLE_SUFFIX_PATTERN = /\s*\([^)]*\)\s*$/;

const appendLine = (state: ParseState, line: string, lineNumber: number): ParseState => {
  if (state.error) return state;
  const match = TURN_PATTERN.exec(line);
  if (match) return { ...state, turns: [...state.turns, { name: match[1].replace(STYLE_SUFFIX_PATTERN, "").trim(), text: match[2] }] };
  const previous = state.turns.at(-1);
  if (!previous) return { ...state, error: `Line ${lineNumber} has no speaker. Start it with a name, like "Ploy: สวัสดีค่ะ".` };
  return { ...state, turns: [...state.turns.slice(0, -1), { ...previous, text: `${previous.text} ${line}` }] };
};

export const parseDialogue = (input: string): Result<{ names: readonly string[]; turns: readonly ParsedTurn[] }> => {
  const parsed = input
    .split(/\r?\n/)
    .map((line, index) => ({ line: line.trim(), lineNumber: index + 1 }))
    .filter(({ line }) => line.length > 0)
    .reduce<ParseState>((state, { line, lineNumber }) => appendLine(state, line, lineNumber), { turns: [], error: null });
  if (parsed.error) return { ok: false, error: { code: "BAD_INPUT", message: parsed.error } };
  if (parsed.turns.length === 0) return { ok: false, error: { code: "BAD_INPUT", message: "Paste at least one line in the form Name: text." } };
  const names = [...new Set(parsed.turns.map((turn) => turn.name))];
  if (names.length > SCRIPT_LIMITS.maxSpeakers)
    return {
      ok: false,
      error: { code: "BAD_INPUT", message: `Mork handles up to ${SCRIPT_LIMITS.maxSpeakers} speakers per dialogue. Found ${names.length}: ${names.join(", ")}.` },
    };
  if (parsed.turns.length > SCRIPT_LIMITS.maxLines)
    return { ok: false, error: { code: "BAD_INPUT", message: `Keep a dialogue under ${SCRIPT_LIMITS.maxLines} lines.` } };
  return { ok: true, data: { names, turns: parsed.turns } };
};

export const turnsToScriptLines = (
  turns: readonly ParsedTurn[],
  names: readonly string[],
  createId: () => string,
): readonly ScriptLine[] =>
  turns.map((turn) => ({ id: createId(), speaker: SPEAKER_KEYS[names.indexOf(turn.name)] ?? "A", text: turn.text }));
