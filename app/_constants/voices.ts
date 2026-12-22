export const GEMINI_VOICES: readonly GeminiVoice[] = [
  { name: "Zephyr", style: "Bright" },
  { name: "Puck", style: "Upbeat" },
  { name: "Charon", style: "Informative" },
  { name: "Kore", style: "Firm" },
  { name: "Fenrir", style: "Excitable" },
  { name: "Leda", style: "Youthful" },
  { name: "Orus", style: "Firm" },
  { name: "Aoede", style: "Breezy" },
  { name: "Callirrhoe", style: "Easy-going" },
  { name: "Autonoe", style: "Bright" },
  { name: "Enceladus", style: "Breathy" },
  { name: "Iapetus", style: "Clear" },
  { name: "Umbriel", style: "Easy-going" },
  { name: "Algieba", style: "Smooth" },
  { name: "Despina", style: "Smooth" },
  { name: "Erinome", style: "Clear" },
  { name: "Algenib", style: "Gravelly" },
  { name: "Rasalgethi", style: "Informative" },
  { name: "Laomedeia", style: "Upbeat" },
  { name: "Achernar", style: "Soft" },
  { name: "Alnilam", style: "Firm" },
  { name: "Schedar", style: "Even" },
  { name: "Gacrux", style: "Mature" },
  { name: "Pulcherrima", style: "Forward" },
  { name: "Achird", style: "Friendly" },
  { name: "Zubenelgenubi", style: "Casual" },
  { name: "Vindemiatrix", style: "Gentle" },
  { name: "Sadachbia", style: "Lively" },
  { name: "Sadaltager", style: "Knowledgeable" },
  { name: "Sulafat", style: "Warm" },
];

export const SPEAKER_KEYS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const satisfies readonly SpeakerKey[];

export const SPEAKER_COLOR_CLASS: Readonly<Record<SpeakerKey, string>> = {
  A: "bg-speaker-a",
  B: "bg-speaker-b",
  C: "bg-speaker-c",
  D: "bg-speaker-d",
  E: "bg-speaker-e",
  F: "bg-speaker-f",
  G: "bg-speaker-g",
  H: "bg-speaker-h",
};

export const defaultSpeakerName = (key: SpeakerKey): string => `Speaker ${key}`;

export const DEFAULT_SPEAKERS: readonly SpeakerProfile[] = [
  { key: "A", name: "Speaker A", voice: "Kore", style: "" },
  { key: "B", name: "Speaker B", voice: "Puck", style: "" },
];
