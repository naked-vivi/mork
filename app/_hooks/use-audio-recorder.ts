"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RECORDER } from "@/app/_constants/recorder";
import { MS_PER_SECOND } from "@/app/_constants/time";

type RecorderStatus = "idle" | "requesting" | "recording" | "recorded" | "error";

type RecorderState = {
  readonly status: RecorderStatus;
  readonly elapsedSeconds: number;
  readonly audioUrl: string | null;
  readonly error: string | null;
};

const INITIAL_STATE: RecorderState = { status: "idle", elapsedSeconds: 0, audioUrl: null, error: null };

const stopTracks = (stream: MediaStream | null) => stream?.getTracks().forEach((track) => track.stop());

export const useAudioRecorder = () => {
  const [state, setState] = useState<RecorderState>(INITIAL_STATE);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const urlRef = useRef<string | null>(null);

  const clearTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const releaseUrl = () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
  };

  const stop = useCallback(() => {
    clearTimer();
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }, []);

  const start = useCallback(async () => {
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setState({ ...INITIAL_STATE, status: "error", error: "This browser cannot record audio. Try a recent Chrome, Edge, Firefox or Safari." });
      return;
    }
    releaseUrl();
    setState({ ...INITIAL_STATE, status: "requesting" });
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      recorder.addEventListener("dataavailable", (event) => chunks.push(event.data));
      recorder.addEventListener("stop", () => {
        stopTracks(stream);
        const url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
        urlRef.current = url;
        setState((current) => ({ ...current, status: "recorded", audioUrl: url }));
      });
      streamRef.current = stream;
      recorderRef.current = recorder;
      recorder.start();
      const startedAt = Date.now();
      timerRef.current = setInterval(() => {
        const elapsedSeconds = Math.floor((Date.now() - startedAt) / MS_PER_SECOND);
        setState((current) => ({ ...current, elapsedSeconds }));
        if (elapsedSeconds >= RECORDER.maxSeconds) stop();
      }, RECORDER.tickMs);
      setState({ ...INITIAL_STATE, status: "recording" });
    } catch {
      setState({ ...INITIAL_STATE, status: "error", error: "Microphone access was blocked. Allow it in your browser settings and try again." });
    }
  }, [stop]);

  const reset = useCallback(() => {
    stop();
    releaseUrl();
    setState(INITIAL_STATE);
  }, [stop]);

  useEffect(
    () => () => {
      clearTimer();
      stopTracks(streamRef.current);
      releaseUrl();
    },
    [],
  );

  return { ...state, start, stop, reset };
};
