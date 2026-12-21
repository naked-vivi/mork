"use client";

import { VoiceSelect } from "@/app/_components/studio/voice-select";
import { SpeakerDot } from "@/app/_components/shared/speaker-dot";
import { Field, FieldLabel } from "@/app/_components/ui/field";
import { Input } from "@/app/_components/ui/input";
import { SCRIPT_LIMITS } from "@/app/_constants/generation";

type SpeakerCardProps = {
  speaker: SpeakerProfile;
  dispatch: React.Dispatch<ScriptEditorAction>;
};

export function SpeakerCard({ speaker, dispatch }: SpeakerCardProps) {
  const update = (patch: Partial<Omit<SpeakerProfile, "key">>) => dispatch({ type: "updateSpeaker", key: speaker.key, patch });
  const idPrefix = `speaker-${speaker.key.toLowerCase()}`;
  return (
    <fieldset className="flex flex-col gap-4 rounded-xl border bg-background p-4">
      <legend className="flex items-center gap-2 px-1 font-mono text-xs tracking-wide text-muted-foreground uppercase">
        <SpeakerDot speaker={speaker.key} />
        Speaker {speaker.key}
      </legend>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-name`}>Name</FieldLabel>
        <Input id={`${idPrefix}-name`} value={speaker.name} maxLength={SCRIPT_LIMITS.maxSpeakerNameLength} onChange={(event) => update({ name: event.target.value })} />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-voice`}>Voice</FieldLabel>
        <VoiceSelect id={`${idPrefix}-voice`} value={speaker.voice} onValueChange={(voice) => update({ voice })} />
      </Field>
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-style`}>Delivery</FieldLabel>
        <Input
          id={`${idPrefix}-style`}
          value={speaker.style}
          maxLength={SCRIPT_LIMITS.maxStyleLength}
          placeholder="friendly, slow and clear"
          onChange={(event) => update({ style: event.target.value })}
        />
      </Field>
    </fieldset>
  );
}
