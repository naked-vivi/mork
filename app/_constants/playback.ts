export const LESSON_PLAYBACK = {
  wholeDialogue: "Play the whole dialogue",
  hint: "Tap the play button beside a line to hear just that line.",
  playLine: (lineNumber: number, speaker: string) => `Play line ${lineNumber}, ${speaker}`,
  stopLine: (lineNumber: number, speaker: string) => `Stop line ${lineNumber}, ${speaker}`,
} as const;
