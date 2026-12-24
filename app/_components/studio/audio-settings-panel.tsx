"use client";

import { TbLoader2, TbWaveSine } from "react-icons/tb";
import { AudioPlayer } from "@/app/_components/shared/audio-player";
import { Button } from "@/app/_components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/app/_components/ui/field";
import { Progress } from "@/app/_components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { Slider } from "@/app/_components/ui/slider";
import { GENERATION_ERRORS, PAUSE_MS, STUDIO_AUDIO, TTS_MODELS } from "@/app/_constants/generation";
import { MS_PER_SECOND } from "@/app/_constants/time";
import { formatDuration } from "@/app/_lib/format";
import { generationPercent, generationProgressLabel, modelSupportsLanguage } from "@/app/_lib/tts";

type AudioSettingsPanelProps = {
  model: GeminiTtsModel;
  pauseMs: number;
  language: string;
  audio: LessonAudio;
  downloadName: string;
  progress: AudioGenerationProgress;
  canGenerate: boolean;
  onGenerate: () => void;
  dispatch: React.Dispatch<ScriptEditorAction>;
};

export function AudioSettingsPanel({ model, pauseMs, language, audio, downloadName, progress, canGenerate, onGenerate, dispatch }: AudioSettingsPanelProps) {
  const selected = TTS_MODELS.find((option) => option.id === model);
  const unsupported = !modelSupportsLanguage(model, language);
  const busy = progress.phase !== "idle";
  const progressLabel = generationProgressLabel(progress);
  return (
    <section aria-labelledby="audio-settings-title" className="flex flex-col gap-5 rounded-xl border bg-background p-4">
      <h2 id="audio-settings-title" className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
        {STUDIO_AUDIO.title}
      </h2>
      <Field data-invalid={unsupported}>
        <FieldLabel htmlFor="tts-model">Model</FieldLabel>
        <Select value={model} disabled={busy} onValueChange={(value) => dispatch({ type: "setModel", model: value as GeminiTtsModel })}>
          <SelectTrigger id="tts-model" className="w-full" aria-describedby="tts-model-note">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {TTS_MODELS.map((option) => (
              <SelectItem key={option.id} value={option.id}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldDescription id="tts-model-note" className={unsupported ? "text-destructive" : undefined}>
          {unsupported ? GENERATION_ERRORS.modelLanguage : selected?.note}
        </FieldDescription>
      </Field>
      <Field>
        <div className="flex items-baseline justify-between">
          <FieldLabel id="pause-label">Pause between lines</FieldLabel>
          <span className="font-mono text-xs text-muted-foreground">{(pauseMs / MS_PER_SECOND).toFixed(1)} s</span>
        </div>
        <Slider
          aria-labelledby="pause-label"
          min={PAUSE_MS.min}
          max={PAUSE_MS.max}
          step={PAUSE_MS.step}
          value={[pauseMs]}
          disabled={busy}
          onValueChange={([value]) => dispatch({ type: "setPause", pauseMs: value ?? PAUSE_MS.default })}
        />
      </Field>
      <div className="flex flex-col gap-3 border-t pt-4">
        <Button type="button" disabled={busy || unsupported || !canGenerate} aria-describedby="generate-note" onClick={onGenerate}>
          {busy ? <TbLoader2 data-icon="inline-start" className="animate-spin" /> : <TbWaveSine data-icon="inline-start" />}
          {busy ? progressLabel : audio.audioUrl ? STUDIO_AUDIO.regenerate : STUDIO_AUDIO.generate}
        </Button>
        {busy ? <Progress value={generationPercent(progress)} aria-label={progressLabel} /> : null}
        <p id="generate-note" aria-live="polite" className="text-xs leading-relaxed text-muted-foreground">
          {busy ? progressLabel : STUDIO_AUDIO.note}
        </p>
      </div>
      {audio.audioUrl ? (
        <div className="flex flex-col gap-3 border-t pt-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-medium">{STUDIO_AUDIO.latest}</h3>
            {audio.durationSeconds === null ? null : <span className="font-mono text-xs text-muted-foreground">{formatDuration(audio.durationSeconds)}</span>}
          </div>
          <AudioPlayer src={audio.audioUrl} label={STUDIO_AUDIO.player} downloadName={downloadName} />
        </div>
      ) : null}
    </section>
  );
}
