"use client";

import { useEffect, useRef, useState } from "react";
import { activeLineAt, msToSeconds, secondsToMs, timingFor } from "@/app/_lib/playback";

export const useLessonPlayback = (timings: readonly LineTiming[]) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const stopAtRef = useRef<number | null>(null);
  const seekingForLineRef = useRef(false);
  const timingsRef = useRef(timings);
  const [activeLineId, setActiveLineId] = useState<string | null>(null);
  const [soloLineId, setSoloLineId] = useState<string | null>(null);

  useEffect(() => {
    timingsRef.current = timings;
  }, [timings]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const frame = { id: 0 };
    const endSolo = () => {
      stopAtRef.current = null;
      setSoloLineId(null);
    };
    const tick = () => {
      const positionMs = secondsToMs(audio.currentTime);
      const stopAt = stopAtRef.current;
      if (stopAt !== null && positionMs >= stopAt) {
        audio.pause();
        endSolo();
      }
      setActiveLineId(activeLineAt(timingsRef.current, positionMs));
      if (!audio.paused) frame.id = requestAnimationFrame(tick);
    };
    const onPlay = () => {
      cancelAnimationFrame(frame.id);
      frame.id = requestAnimationFrame(tick);
    };
    const onPause = () => cancelAnimationFrame(frame.id);
    const onSeeking = () => {
      if (seekingForLineRef.current) seekingForLineRef.current = false;
      else endSolo();
      setActiveLineId(activeLineAt(timingsRef.current, secondsToMs(audio.currentTime)));
    };
    const onEnded = () => {
      endSolo();
      setActiveLineId(null);
    };
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("seeking", onSeeking);
    audio.addEventListener("ended", onEnded);
    return () => {
      cancelAnimationFrame(frame.id);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("seeking", onSeeking);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const playLine = (lineId: string) => {
    const audio = audioRef.current;
    const timing = timingFor(timings, lineId);
    if (!audio || !timing) return;
    if (soloLineId === lineId && !audio.paused) {
      audio.pause();
      stopAtRef.current = null;
      setSoloLineId(null);
      return;
    }
    seekingForLineRef.current = true;
    stopAtRef.current = timing.endMs;
    setSoloLineId(lineId);
    audio.currentTime = msToSeconds(timing.startMs);
    audio.play().catch(() => setSoloLineId(null));
  };

  return { audioRef, activeLineId, soloLineId, playLine };
};
