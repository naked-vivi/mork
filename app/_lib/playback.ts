import { MS_PER_SECOND } from "@/app/_constants/time";

export const timingFor = (timings: readonly LineTiming[], lineId: string): LineTiming | undefined =>
  timings.find((timing) => timing.lineId === lineId);

export const activeLineAt = (timings: readonly LineTiming[], positionMs: number): string | null =>
  timings.find((timing, index) => positionMs >= timing.startMs && positionMs < (timings[index + 1]?.startMs ?? timing.endMs))?.lineId ?? null;

export const secondsToMs = (seconds: number): number => seconds * MS_PER_SECOND;

export const msToSeconds = (ms: number): number => ms / MS_PER_SECOND;
