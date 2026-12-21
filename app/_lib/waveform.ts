const LCG_MULTIPLIER = 1_664_525;
const LCG_INCREMENT = 1_013_904_223;
const LCG_MODULUS = 2 ** 32;
const MIN_BAR_HEIGHT = 0.18;

const nextSeed = (seed: number) => (seed * LCG_MULTIPLIER + LCG_INCREMENT) % LCG_MODULUS;

export const waveformHeights = (count: number, seed: number): readonly number[] =>
  Array.from({ length: count }).reduce<{ seed: number; heights: number[] }>(
    (state) => {
      const seedValue = nextSeed(state.seed);
      return { seed: seedValue, heights: [...state.heights, MIN_BAR_HEIGHT + (seedValue / LCG_MODULUS) * (1 - MIN_BAR_HEIGHT)] };
    },
    { seed, heights: [] },
  ).heights;

export const speakerWaveform = (
  lines: readonly Pick<ScriptLine, "speaker" | "text">[],
  barsPerLine: number,
): readonly { speaker: SpeakerKey; height: number }[] =>
  lines.flatMap((line, index) =>
    waveformHeights(barsPerLine, index + line.text.length).map((height) => ({ speaker: line.speaker, height })),
  );
