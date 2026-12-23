"use client";

import { TbWaveSine } from "react-icons/tb";
import { Button } from "@/app/_components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/app/_components/ui/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { Slider } from "@/app/_components/ui/slider";
import { PAUSE_MS, TTS_MODELS } from "@/app/_constants/generation";
import { MS_PER_SECOND } from "@/app/_constants/time";

const LANGUAGES_NEEDING_FLASH = ["th", "my"];

type AudioSettingsPanelProps = {
  model: GeminiTtsModel;
  pauseMs: number;
  language: string;
  dispatch: React.Dispatch<ScriptEditorAction>;
};

export function AudioSettingsPanel({ model, pauseMs, language, dispatch }: AudioSettingsPanelProps) {
  const selected = TTS_MODELS.find((option) => option.id === model);
  const unsupported = Boolean(selected && !selected.thaiAndBurmese && LANGUAGES_NEEDING_FLASH.includes(language));
  return (
    <section aria-labelledby="audio-settings-title" className="flex flex-col gap-5 rounded-xl border bg-background p-4">
      <h2 id="audio-settings-title" className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
        Audio
      </h2>
      <Field data-invalid={unsupported}>
        <FieldLabel htmlFor="tts-model">Model</FieldLabel>
        <Select value={model} onValueChange={(value) => dispatch({ type: "setModel", model: value as GeminiTtsModel })}>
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
          {unsupported ? "Flash-Lite cannot speak Thai or Burmese. Switch to Flash." : selected?.note}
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
          onValueChange={([value]) => dispatch({ type: "setPause", pauseMs: value ?? PAUSE_MS.default })}
        />
      </Field>
      <div className="flex flex-col gap-2 border-t pt-4">
        <Button type="button" disabled aria-describedby="generate-note">
          <TbWaveSine data-icon="inline-start" />
          Generate audio
        </Button>
        <p id="generate-note" className="text-xs leading-relaxed text-muted-foreground">
          Generation is not connected yet. Save the draft now and generate once Gemini is wired in.
        </p>
      </div>
    </section>
  );
}
