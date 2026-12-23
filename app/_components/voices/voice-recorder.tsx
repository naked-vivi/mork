"use client";

import { TbMicrophone, TbPlayerStop, TbRotate } from "react-icons/tb";
import { useState } from "react";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { Button } from "@/app/_components/ui/button";
import { Label } from "@/app/_components/ui/label";
import { Switch } from "@/app/_components/ui/switch";
import { RECORDER } from "@/app/_constants/recorder";
import { formatDuration } from "@/app/_lib/format";
import { useAudioRecorder } from "@/app/_hooks/use-audio-recorder";

const STATUS_TEXT: Readonly<Record<string, string>> = {
  idle: `Read a few natural sentences for ${RECORDER.minSeconds} to ${RECORDER.maxSeconds} seconds in a quiet room.`,
  requesting: "Waiting for microphone permission.",
  recording: "Recording. Speak at your normal teaching pace.",
  recorded: "Listen back before you keep it.",
  error: "",
};

export function VoiceRecorder() {
  const recorder = useAudioRecorder();
  const [consented, setConsented] = useState(false);
  const isRecording = recorder.status === "recording";
  return (
    <section aria-labelledby="my-voice-title" className="flex flex-col gap-5 rounded-2xl border bg-surface p-5 sm:p-6">
      <div className="flex flex-col gap-1.5">
        <h2 id="my-voice-title" className="text-base font-medium">
          My voice
        </h2>
        <p className="text-sm text-muted-foreground">
          Record a short sample so Gemini can speak one side of a dialogue in your own voice.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border bg-background p-4">
        <Button
          type="button"
          size="icon-lg"
          variant={isRecording ? "destructive" : "default"}
          aria-label={isRecording ? "Stop recording" : "Start recording"}
          disabled={recorder.status === "requesting"}
          onClick={isRecording ? recorder.stop : recorder.start}
          className="rounded-full"
        >
          {isRecording ? <TbPlayerStop /> : <TbMicrophone />}
        </Button>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="font-mono text-sm" aria-live="polite">
            {formatDuration(recorder.elapsedSeconds)} / {formatDuration(RECORDER.maxSeconds)}
          </span>
          <span className="text-xs text-muted-foreground">{STATUS_TEXT[recorder.status]}</span>
        </div>
        {recorder.status === "recorded" ? (
          <Button type="button" variant="ghost" size="sm" onClick={recorder.reset}>
            <TbRotate data-icon="inline-start" />
            Record again
          </Button>
        ) : null}
      </div>
      <FormAlert message={recorder.error} />
      {recorder.audioUrl ? <audio controls src={recorder.audioUrl} className="w-full" aria-label="Your recorded sample" /> : null}
      <div className="flex items-start gap-3">
        <Switch id="voice-consent" checked={consented} onCheckedChange={setConsented} />
        <Label htmlFor="voice-consent" className="text-sm leading-relaxed font-normal text-muted-foreground">
          This is my own voice, and I agree to Mork using this sample only to generate audio for my lessons.
        </Label>
      </div>
      <div className="flex flex-col gap-2 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="save-voice-note" className="text-xs text-muted-foreground">
          Saving voices is not connected yet. Your sample stays in this browser tab.
        </p>
        <Button type="button" disabled aria-describedby="save-voice-note">
          Save voice
        </Button>
      </div>
    </section>
  );
}
