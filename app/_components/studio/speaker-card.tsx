"use client";

import { TbX } from "react-icons/tb";
import { VoiceSelect } from "@/app/_components/studio/voice-select";
import { SpeakerDot } from "@/app/_components/shared/speaker-dot";
import { Button } from "@/app/_components/ui/button";
import { Field, FieldLabel } from "@/app/_components/ui/field";
import { Input } from "@/app/_components/ui/input";
import { SCRIPT_LIMITS } from "@/app/_constants/generation";

type SpeakerCardProps = {
  speaker: SpeakerProfile;
  removable: boolean;
  dispatch: React.Dispatch<ScriptEditorAction>;
};

export function SpeakerCard({ speaker, removable, dispatch }: SpeakerCardProps) {
  const update = (patch: Partial<Omit<SpeakerProfile, "key">>) => dispatch({ type: "updateSpeaker", key: speaker.key, patch });
  const idPrefix = `speaker-${speaker.key.toLowerCase()}`;
  return (
    <fieldset className="relative flex flex-col gap-4 rounded-xl border bg-background p-4">
      <legend className="flex items-center gap-2 px-1 font-mono text-xs tracking-wide text-muted-foreground uppercase">
        <SpeakerDot speaker={speaker.key} />
        Speaker {speaker.key}
      </legend>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="absolute top-2 right-2"
        aria-label={`Remove ${speaker.name || `speaker ${speaker.key}`}`}
        title={removable ? undefined : "Move or delete this speaker's lines first"}
        disabled={!removable}
        onClick={() => dispatch({ type: "removeSpeaker", key: speaker.key })}
      >
        <TbX />
      </Button>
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
