import { AUDIO_FORMAT, SPEECH_SPLIT } from "@/app/_constants/generation";
import { MS_PER_SECOND } from "@/app/_constants/time";

type Gap = { readonly start: number; readonly end: number; readonly center: number; readonly length: number };

const BYTES_PER_SAMPLE = AUDIO_FORMAT.bitsPerSample / 8;
const FRAME_SAMPLES = Math.round((AUDIO_FORMAT.sampleRate * SPEECH_SPLIT.frameMs) / MS_PER_SECOND);
const FRAME_BYTES = FRAME_SAMPLES * BYTES_PER_SAMPLE;

const msToFrames = (ms: number): number => Math.round(ms / SPEECH_SPLIT.frameMs);

const frameLoudness = (pcm: Uint8Array): readonly number[] => {
  const samples = new Int16Array(pcm.slice(0, Math.floor(pcm.byteLength / FRAME_BYTES) * FRAME_BYTES).buffer);
  return Array.from({ length: samples.length / FRAME_SAMPLES }, (_, frame) =>
    Math.sqrt(samples.subarray(frame * FRAME_SAMPLES, (frame + 1) * FRAME_SAMPLES).reduce((sum, sample) => sum + sample * sample, 0) / FRAME_SAMPLES),
  );
};

const percentile = (values: readonly number[], fraction: number): number =>
  [...values].sort((a, b) => a - b)[Math.min(values.length - 1, Math.floor(values.length * fraction))] ?? 0;

const silentGaps = (loudness: readonly number[], threshold: number): readonly Gap[] => {
  const silent = loudness.map((value) => value < threshold);
  const starts = silent.flatMap((quiet, index) => (quiet && !silent[index - 1] ? [index] : []));
  const ends = silent.flatMap((quiet, index) => (quiet && !silent[index + 1] ? [index + 1] : []));
  return starts.map((start, index) => {
    const end = ends[index] ?? start;
    return { start, end, center: (start + end) / 2, length: end - start };
  });
};

const expectedCuts = (texts: readonly string[], speechStart: number, speechEnd: number): readonly number[] => {
  const weights = texts.map((text) => [...text.replace(/\s+/g, "")].length + SPEECH_SPLIT.extraCharsPerLine);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const cumulative = weights.slice(0, -1).map((_, index) => weights.slice(0, index + 1).reduce((sum, weight) => sum + weight, 0));
  return cumulative.map((value) => speechStart + (value / total) * (speechEnd - speechStart));
};

const chooseGaps = (gaps: readonly Gap[], expected: readonly number[], averageLine: number): readonly Gap[] | null => {
  if (gaps.length < expected.length || expected.length === 0) return expected.length === 0 ? [] : null;
  const cap = msToFrames(SPEECH_SPLIT.gapScoreCapMs);
  const score = (gap: Gap, cut: number) =>
    Math.min(gap.length, cap) / cap - (SPEECH_SPLIT.distanceWeight * Math.abs(gap.center - (expected[cut] ?? 0))) / averageLine;
  const scores: number[][] = [gaps.map((gap) => score(gap, 0))];
  const from: number[][] = [gaps.map(() => -1)];
  expected.slice(1).forEach((_, offset) => {
    const cut = offset + 1;
    const previous = scores[cut - 1] ?? [];
    const row: number[] = [];
    const links: number[] = [];
    let bestScore = -Infinity;
    let bestIndex = -1;
    gaps.forEach((gap, index) => {
      row.push(bestIndex >= 0 ? bestScore + score(gap, cut) : -Infinity);
      links.push(bestIndex);
      if ((previous[index] ?? -Infinity) > bestScore) {
        bestScore = previous[index] ?? -Infinity;
        bestIndex = index;
      }
    });
    scores.push(row);
    from.push(links);
  });
  const last = scores.at(-1) ?? [];
  const end = last.reduce((best, value, index) => (value > (last[best] ?? -Infinity) ? index : best), 0);
  if (!Number.isFinite(last[end] ?? -Infinity)) return null;
  const indices = from.reduceRight<{ readonly at: number; readonly picks: readonly number[] }>(
    (acc, links) => ({ at: links[acc.at] ?? -1, picks: [acc.at, ...acc.picks] }),
    { at: end, picks: [] },
  ).picks;
  return indices.map((index) => gaps[index]).filter((gap): gap is Gap => Boolean(gap));
};

const quietestNear = (loudness: readonly number[], target: number, radius: number): number => {
  const from = Math.max(0, Math.round(target - radius));
  const to = Math.min(loudness.length - 1, Math.round(target + radius));
  return Array.from({ length: Math.max(1, to - from + 1) }, (_, offset) => from + offset).reduce(
    (best, index) => ((loudness[index] ?? Infinity) < (loudness[best] ?? Infinity) ? index : best),
    from,
  );
};

const trimmed = (pcm: Uint8Array, loudness: readonly number[], threshold: number, start: number, end: number): Uint8Array => {
  const loud = loudness.slice(start, end).flatMap((value, offset) => (value >= threshold ? [start + offset] : []));
  const padding = msToFrames(SPEECH_SPLIT.edgePaddingMs);
  const from = Math.max(start, (loud[0] ?? start) - padding);
  const to = Math.min(end, (loud.at(-1) ?? end - 1) + 1 + padding);
  return pcm.slice(from * FRAME_BYTES, to * FRAME_BYTES);
};

export const splitSpeech = (pcm: Uint8Array, texts: readonly string[]): readonly Uint8Array[] | null => {
  const loudness = frameLoudness(pcm);
  const loudest = percentile(loudness, SPEECH_SPLIT.loudPercentile);
  if (loudest < SPEECH_SPLIT.minSpeechLoudness || texts.length === 0) return null;
  const threshold = loudest * SPEECH_SPLIT.silenceRatio;
  const speechStart = loudness.findIndex((value) => value >= threshold);
  const speechEnd = loudness.findLastIndex((value) => value >= threshold) + 1;
  if (speechStart < 0) return null;
  const gaps = silentGaps(loudness, threshold).filter(
    (gap) => gap.start > speechStart && gap.end < speechEnd && gap.length >= msToFrames(SPEECH_SPLIT.minGapMs),
  );
  const expected = expectedCuts(texts, speechStart, speechEnd);
  const averageLine = (speechEnd - speechStart) / texts.length;
  const chosen = chooseGaps(gaps, expected, averageLine);
  const cuts = chosen ? chosen.map((gap) => Math.round(gap.center)) : expected.map((cut) => quietestNear(loudness, cut, averageLine / 4));
  const bounds = [speechStart, ...cuts, speechEnd];
  return bounds.slice(0, -1).map((start, index) => trimmed(pcm, loudness, threshold, start, bounds[index + 1] ?? start));
};
