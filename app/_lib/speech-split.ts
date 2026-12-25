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

const toGap = (start: number, end: number): Gap => ({ start, end, center: (start + end) / 2, length: end - start });

const silentGaps = (loudness: readonly number[], threshold: number): readonly Gap[] => {
  const silent = loudness.map((value) => value < threshold);
  const starts = silent.flatMap((quiet, index) => (quiet && !silent[index - 1] ? [index] : []));
  const ends = silent.flatMap((quiet, index) => (quiet && !silent[index + 1] ? [index + 1] : []));
  const blip = msToFrames(SPEECH_SPLIT.mergeBlipMs);
  return starts.reduce<readonly Gap[]>((gaps, start, index) => {
    const end = ends[index] ?? start;
    const last = gaps.at(-1);
    return last && start - last.end <= blip ? [...gaps.slice(0, -1), toGap(last.start, end)] : [...gaps, toGap(start, end)];
  }, []);
};

const expectedLengths = (texts: readonly string[], span: number): readonly number[] => {
  const weights = texts.map((text) => [...text.replace(/\s+/g, "")].length + SPEECH_SPLIT.extraCharsPerLine);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => (weight / total) * span);
};

const chooseGaps = (gaps: readonly Gap[], lengths: readonly number[], speechStart: number, speechEnd: number): readonly Gap[] | null => {
  const cutCount = lengths.length - 1;
  if (cutCount === 0) return [];
  if (gaps.length < cutCount) return null;
  const expected = lengths.slice(0, -1).map((_, index) => speechStart + lengths.slice(0, index + 1).reduce((sum, length) => sum + length, 0));
  const averageLine = (speechEnd - speechStart) / lengths.length;
  const cap = msToFrames(SPEECH_SPLIT.gapScoreCapMs);
  const shortest = (line: number) => SPEECH_SPLIT.minLineFraction * (lengths[line] ?? 0);
  const score = (gap: Gap, cut: number) =>
    (SPEECH_SPLIT.gapWeight * Math.min(gap.length, cap)) / cap - (SPEECH_SPLIT.distanceWeight * Math.abs(gap.center - (expected[cut] ?? 0))) / averageLine;
  const scores: number[][] = [gaps.map((gap) => (gap.center - speechStart >= shortest(0) ? score(gap, 0) : -Infinity))];
  const from: number[][] = [gaps.map(() => -1)];
  expected.slice(1).forEach((_, offset) => {
    const cut = offset + 1;
    const previous = scores[cut - 1] ?? [];
    const row: number[] = [];
    const links: number[] = [];
    const best = { score: -Infinity, index: -1, next: 0 };
    gaps.forEach((gap, index) => {
      while (best.next < index && gap.center - (gaps[best.next]?.center ?? 0) >= shortest(cut)) {
        if ((previous[best.next] ?? -Infinity) > best.score) {
          best.score = previous[best.next] ?? -Infinity;
          best.index = best.next;
        }
        best.next += 1;
      }
      row.push(best.index >= 0 ? best.score + score(gap, cut) : -Infinity);
      links.push(best.index);
    });
    scores.push(row);
    from.push(links);
  });
  const last = (scores.at(-1) ?? []).map((value, index) => (speechEnd - (gaps[index]?.center ?? 0) >= shortest(cutCount) ? value : -Infinity));
  const end = last.reduce((bestIndex, value, index) => (value > (last[bestIndex] ?? -Infinity) ? index : bestIndex), 0);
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

type SpeechAnalysis = { readonly loudness: readonly number[]; readonly threshold: number; readonly bounds: readonly number[] };

const analyse = (pcm: Uint8Array, texts: readonly string[]): SpeechAnalysis | null => {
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
  const lengths = expectedLengths(texts, speechEnd - speechStart);
  const chosen = chooseGaps(gaps, lengths, speechStart, speechEnd);
  const evenCuts = lengths.slice(0, -1).map((_, index) => speechStart + lengths.slice(0, index + 1).reduce((sum, length) => sum + length, 0));
  const averageLine = (speechEnd - speechStart) / texts.length;
  const cuts = chosen ? chosen.map((gap) => Math.round(gap.center)) : evenCuts.map((cut) => quietestNear(loudness, cut, averageLine / 4));
  return { loudness, threshold, bounds: [speechStart, ...cuts, speechEnd] };
};

export const lineCutsMs = (pcm: Uint8Array, texts: readonly string[]): readonly number[] | null =>
  analyse(pcm, texts)?.bounds.slice(1, -1).map((frame) => frame * SPEECH_SPLIT.frameMs) ?? null;

export const splitSpeech = (pcm: Uint8Array, texts: readonly string[]): readonly Uint8Array[] | null => {
  const analysis = analyse(pcm, texts);
  if (!analysis) return null;
  const { loudness, threshold, bounds } = analysis;
  return bounds.slice(0, -1).map((start, index) => trimmed(pcm, loudness, threshold, start, bounds[index + 1] ?? start));
};
