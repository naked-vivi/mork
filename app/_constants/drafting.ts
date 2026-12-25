export const CLAUDE_MODEL = "claude-opus-5-6";

export const CLAUDE_FALLBACK_BETA = "server-side-fallback-2026-07-01";

export const CLAUDE_EFFORT = "medium";

export const CLAUDE_MAX_TOKENS = 16_000;

export const CLAUDE_TIMEOUT_MS = 150_000;

export const CLAUDE_MAX_RETRIES = 1;

export const DAILY_DRAFT_LIMIT = 20;

export const DRAFT_KINDS = ["draft", "fill"] as const satisfies readonly DraftKind[];

export const DRAFT_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

export const DRAFT_LENGTHS = [
  { id: "short", label: "Short, about 6 lines", lines: 6 },
  { id: "medium", label: "Medium, about 10 lines", lines: 10 },
  { id: "long", label: "Long, about 16 lines", lines: 16 },
] as const;

export const DEFAULT_DRAFT = {
  level: "Beginner",
  speakerCount: 2,
  length: "medium",
  translationLanguage: "en",
} as const;

export const DRAFT_LIMITS = {
  minTopicLength: 3,
  maxTopicLength: 300,
  maxSummaryLength: 400,
  maxLevelLength: 40,
  maxVocabulary: 20,
  maxTermLength: 120,
  minDraftVocabulary: 3,
  maxDraftVocabulary: 8,
} as const;

export const ROMANIZATION_STYLES: Readonly<Record<string, string>> = {
  th: "Thai romanization in the Paiboon style with tone marks, syllables joined by hyphens, for example sà-wàt-dii khâ",
  my: "Burmese romanization based on MLCTS, written simply for learners",
  ja: "Hepburn romaji",
  ko: "Revised Romanization of Korean",
  zh: "Hanyu Pinyin with tone marks",
};

export const DRAFT_COPY = {
  open: "Draft with Claude",
  title: "Draft with Claude",
  intro: "Describe the scene and Claude writes the dialogue with how to say each line, what it means and a short word list. Check it before you save.",
  topicLabel: "What happens in the dialogue",
  topicPlaceholder: "Buying street food at a night market and asking how spicy it is",
  levelLabel: "Level",
  speakersLabel: "Speakers",
  lengthLabel: "Length",
  translationLabel: "Translate into",
  draft: "Draft dialogue",
  drafting: "Drafting",
  replaceNote: "Drafting replaces the current lines.",
  fill: "Fill in what's missing",
  filling: "Filling in",
  fillNote: "Adds how to say each line and what it means where they are empty, plus a summary and word list if you have none. Nothing you wrote is changed.",
  left: (remaining: number, limit: number) => `${remaining} of ${limit} drafts left today`,
  cancel: "Close",
  drafted: "Draft ready. Check it, then save.",
  filled: "Filled in. Check it, then save.",
  speakerCount: (count: number) => (count === 1 ? "1 speaker" : `${count} speakers`),
} as const;

export const DRAFT_ERRORS = {
  quota: (limit: number) => `You have used all ${limit} drafts for today. Try again tomorrow.`,
  refused: "Claude would not write this one. Try a different topic.",
  incomplete: "Claude could not finish the draft. Try again.",
  busy: "Claude is busy right now. Try again in a minute.",
  failed: "Could not reach Claude. Try again.",
  invalid: "Claude's draft did not fit a Mork lesson. Try again.",
  noLines: "Write at least one line first.",
} as const;

export const LESSON_NOTES_COPY = {
  title: "For students",
  intro: "Shown on the student page under the dialogue.",
  levelLabel: "Level",
  levelPlaceholder: "Beginner",
  summaryLabel: "Summary",
  summaryPlaceholder: "What happens in the dialogue, in a sentence or two.",
  vocabularyLabel: "Word list",
  term: "Word or phrase",
  romanization: "How to say it",
  meaning: "Meaning",
  addWord: "Add word",
  removeWord: (index: number) => `Remove word ${index}`,
  empty: "No words yet. Add the ones students should learn.",
} as const;
