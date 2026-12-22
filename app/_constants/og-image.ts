const COLORS = {
  background: "#ffffff",
  dots: "#dcdcdc",
  ink: "#1e1e1e",
  muted: "#525252",
  faint: "#737373",
  rule: "#a3a3a3",
  dialogue: "#3a3a3a",
  brand: "#ffd900",
  speakerA: "#4f46e5",
  speakerAFill: "#a5b4fc",
  speakerB: "#0f766e",
  speakerBFill: "#5eead4",
  speakerC: "#c2410c",
  speakerCFill: "#fdba74",
} as const;

export const OG_IMAGE = {
  size: { width: 1200, height: 630 },
  alt: "mork: one teacher, a full cast. Paste a dialogue, give each speaker a voice, share one link with the class.",
  fontName: "Excalifont",
  colors: COLORS,
  dotSpacing: 24,
  dotRadius: 1.2,
  ink: { roughness: 1.3, bowing: 1.2, stroke: COLORS.ink, strokeWidth: 2.2 },
  arrowhead: { size: 16, spread: 0.42 },
  brand: { x: 64, y: 52, logoSize: 46, gap: 14, fontSize: 46, wordmark: "mork" },
  shapes: [
    { kind: "rectangle", x: 58, y: 268, width: 456, height: 78, style: { seed: 11, roughness: 2.2, bowing: 2, stroke: "none", fill: COLORS.brand, fillStyle: "solid" } },
    { kind: "rectangle", x: 608, y: 62, width: 270, height: 168, style: { seed: 21 } },
    { kind: "line", points: [[622, 108], [864, 108]], style: { seed: 22, strokeWidth: 1.4, stroke: COLORS.rule } },
    { kind: "circle", x: 972, y: 150, diameter: 66, style: { seed: 31, stroke: COLORS.speakerA, fill: COLORS.speakerAFill, fillStyle: "hachure", hachureGap: 6, fillWeight: 1.5 } },
    { kind: "circle", x: 1054, y: 150, diameter: 66, style: { seed: 32, stroke: COLORS.speakerB, fill: COLORS.speakerBFill, fillStyle: "hachure", hachureGap: 6, fillWeight: 1.5, hachureAngle: 60 } },
    { kind: "circle", x: 1136, y: 150, diameter: 66, style: { seed: 33, stroke: COLORS.speakerC, fill: COLORS.speakerCFill, fillStyle: "hachure", hachureGap: 6, fillWeight: 1.5, hachureAngle: -20 } },
    { kind: "rectangle", x: 760, y: 334, width: 350, height: 158, style: { seed: 41, fill: COLORS.brand, fillStyle: "solid", strokeWidth: 2.6 } },
    { kind: "polygon", points: [[794, 376], [794, 444], [846, 410]], style: { seed: 42, fill: COLORS.ink, fillStyle: "solid" } },
    { kind: "arrow", points: [[886, 150], [908, 148], [932, 150]], style: { seed: 51 } },
    { kind: "arrow", points: [[966, 228], [934, 278], [880, 326]], style: { seed: 52 } },
    { kind: "arrow", points: [[1054, 228], [1032, 278], [966, 326]], style: { seed: 53 } },
    { kind: "arrow", points: [[1140, 228], [1118, 284], [1056, 326]], style: { seed: 55 } },
    { kind: "arrow", points: [[724, 560], [760, 548], [800, 512]], style: { seed: 54, stroke: COLORS.faint } },
    { kind: "curve", points: [[64, 598], [180, 594], [350, 600]], style: { seed: 61, strokeWidth: 2, stroke: COLORS.brand } },
  ],
  labels: [
    { text: "one teacher,", x: 64, y: 168, size: 84, lineHeight: 1.1 },
    { text: "a full cast.", x: 64, y: 260, size: 84, lineHeight: 1.1 },
    { text: "paste a dialogue, give each speaker a voice, share one link with the class", x: 66, y: 396, size: 28, width: 470, lineHeight: 1.35, color: COLORS.muted },
    { text: "mork.vivianaein.dev", x: 64, y: 560, size: 24 },
    { text: "dialogue.txt", x: 624, y: 72, size: 22 },
    { prefix: "Ploy:", prefixColor: COLORS.speakerA, text: "what would you like?", x: 624, y: 122, size: 19, color: COLORS.dialogue },
    { prefix: "Tawan:", prefixColor: COLORS.speakerB, text: "one iced coffee!", x: 624, y: 151, size: 19, color: COLORS.dialogue },
    { prefix: "Nok:", prefixColor: COLORS.speakerC, text: "make it two!", x: 624, y: 180, size: 19, color: COLORS.dialogue },
    { text: "a voice for each speaker", x: 942, y: 74, size: 19, color: COLORS.faint },
    { text: "Ploy", x: 952, y: 188, size: 21, color: COLORS.speakerA },
    { text: "Tawan", x: 1026, y: 188, size: 21, color: COLORS.speakerB },
    { text: "Nok", x: 1120, y: 188, size: 21, color: COLORS.speakerC },
    { text: "lesson.wav", x: 872, y: 368, size: 36 },
    { text: "one link for the whole class", x: 874, y: 418, size: 21, width: 230, lineHeight: 1.3 },
    { text: "works from Myanmar, no VPN", x: 560, y: 562, size: 22, color: COLORS.faint },
  ],
} as const satisfies {
  size: { width: number; height: number };
  alt: string;
  fontName: string;
  colors: Record<string, string>;
  dotSpacing: number;
  dotRadius: number;
  ink: { roughness: number; bowing: number; stroke: string; strokeWidth: number };
  arrowhead: { size: number; spread: number };
  brand: { x: number; y: number; logoSize: number; gap: number; fontSize: number; wordmark: string };
  shapes: readonly OgShape[];
  labels: readonly OgLabel[];
};
