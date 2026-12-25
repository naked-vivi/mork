"use client";

import { TbLanguage, TbLoader2, TbWand } from "react-icons/tb";
import { useState, useTransition } from "react";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { LanguageSelect } from "@/app/_components/shared/language-select";
import { OptionSelect } from "@/app/_components/shared/option-select";
import { Button } from "@/app/_components/ui/button";
import { Field, FieldLabel } from "@/app/_components/ui/field";
import { Textarea } from "@/app/_components/ui/textarea";
import { DEFAULT_DRAFT, DRAFT_COPY, DRAFT_LENGTHS, DRAFT_LEVELS, DRAFT_LIMITS } from "@/app/_constants/drafting";
import { SCRIPT_LIMITS } from "@/app/_constants/generation";
import { notifySuccess } from "@/app/_lib/notify";
import { draftLessonAction, fillLineNotesAction } from "@/app/_server/actions/drafting-actions";

const LEVEL_OPTIONS = DRAFT_LEVELS.map((level) => ({ value: level, label: level }));
const LENGTH_OPTIONS = DRAFT_LENGTHS.map((length) => ({ value: length.id, label: length.label }));
const SPEAKER_OPTIONS = Array.from({ length: SCRIPT_LIMITS.maxSpeakers }, (_, index) => ({ value: String(index + 1), label: DRAFT_COPY.speakerCount(index + 1) }));

type DraftPanelProps = {
  state: Pick<ScriptEditorState, "language" | "speakers" | "lines">;
  quota: DraftQuota;
  dispatch: React.Dispatch<ScriptEditorAction>;
  onQuota: (quota: DraftQuota) => void;
  onDone: () => void;
};

export function DraftPanel({ state, quota, dispatch, onQuota, onDone }: DraftPanelProps) {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState<(typeof DRAFT_LEVELS)[number]>(DEFAULT_DRAFT.level);
  const [speakerCount, setSpeakerCount] = useState<number>(DEFAULT_DRAFT.speakerCount);
  const [length, setLength] = useState<string>(DEFAULT_DRAFT.length);
  const [translationLanguage, setTranslationLanguage] = useState<string>(DEFAULT_DRAFT.translationLanguage);
  const [error, setError] = useState<string | null>(null);
  const [running, setRunning] = useState<"draft" | "fill" | null>(null);
  const [, startTransition] = useTransition();
  const busy = running !== null;
  const hasLines = state.lines.length > 0;
  const outOfDrafts = quota.remaining <= 0;

  const draft = () => {
    setError(null);
    setRunning("draft");
    startTransition(async () => {
      const result = await draftLessonAction({ topic, level, speakerCount, length, language: state.language, translationLanguage });
      setRunning(null);
      if (!result.ok) {
        setError(result.error.message);
        return;
      }
      dispatch({ type: "applyDraft", draft: result.data.draft, lineIds: result.data.draft.lines.map(() => crypto.randomUUID()) });
      onQuota(result.data.quota);
      notifySuccess(DRAFT_COPY.drafted);
      onDone();
    });
  };

  const fill = () => {
    setError(null);
    setRunning("fill");
    startTransition(async () => {
      const result = await fillLineNotesAction({
        language: state.language,
        translationLanguage,
        speakers: state.speakers.map((speaker) => ({ key: speaker.key, name: speaker.name })),
        lines: state.lines.filter((line) => line.text.trim()).map((line) => ({ id: line.id, speaker: line.speaker, text: line.text })),
      });
      setRunning(null);
      if (!result.ok) {
        setError(result.error.message);
        return;
      }
      dispatch({ type: "applyLineNotes", fill: result.data.fill });
      onQuota(result.data.quota);
      notifySuccess(DRAFT_COPY.filled);
      onDone();
    });
  };

  return (
    <div className="flex flex-col gap-4 border-b bg-background px-4 py-4 sm:px-5">
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-medium">{DRAFT_COPY.title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">{DRAFT_COPY.intro}</p>
      </div>
      <Field>
        <FieldLabel htmlFor="draft-topic">{DRAFT_COPY.topicLabel}</FieldLabel>
        <Textarea
          id="draft-topic"
          rows={2}
          value={topic}
          maxLength={DRAFT_LIMITS.maxTopicLength}
          placeholder={DRAFT_COPY.topicPlaceholder}
          disabled={busy}
          onChange={(event) => setTopic(event.target.value)}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="draft-level">{DRAFT_COPY.levelLabel}</FieldLabel>
          <OptionSelect id="draft-level" value={level} options={LEVEL_OPTIONS} disabled={busy} onValueChange={(value) => setLevel(value as (typeof DRAFT_LEVELS)[number])} />
        </Field>
        <Field>
          <FieldLabel htmlFor="draft-speakers">{DRAFT_COPY.speakersLabel}</FieldLabel>
          <OptionSelect id="draft-speakers" value={String(speakerCount)} options={SPEAKER_OPTIONS} disabled={busy} onValueChange={(value) => setSpeakerCount(Number(value))} />
        </Field>
        <Field>
          <FieldLabel htmlFor="draft-length">{DRAFT_COPY.lengthLabel}</FieldLabel>
          <OptionSelect id="draft-length" value={length} options={LENGTH_OPTIONS} disabled={busy} onValueChange={setLength} />
        </Field>
        <Field>
          <FieldLabel htmlFor="draft-translation">{DRAFT_COPY.translationLabel}</FieldLabel>
          <LanguageSelect id="draft-translation" value={translationLanguage} onValueChange={setTranslationLanguage} />
        </Field>
      </div>
      <FormAlert message={error} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="brand" disabled={busy || outOfDrafts || topic.trim().length < DRAFT_LIMITS.minTopicLength} onClick={draft}>
          {running === "draft" ? <TbLoader2 data-icon="inline-start" className="animate-spin" /> : <TbWand data-icon="inline-start" />}
          {running === "draft" ? DRAFT_COPY.drafting : DRAFT_COPY.draft}
        </Button>
        {hasLines ? (
          <Button type="button" variant="outline" disabled={busy || outOfDrafts} onClick={fill}>
            {running === "fill" ? <TbLoader2 data-icon="inline-start" className="animate-spin" /> : <TbLanguage data-icon="inline-start" />}
            {running === "fill" ? DRAFT_COPY.filling : DRAFT_COPY.fill}
          </Button>
        ) : null}
        <Button type="button" variant="ghost" disabled={busy} onClick={onDone}>
          {DRAFT_COPY.cancel}
        </Button>
      </div>
      <div aria-live="polite" className="flex flex-col gap-1 text-xs leading-relaxed text-muted-foreground">
        {hasLines ? <p>{DRAFT_COPY.replaceNote} {DRAFT_COPY.fillNote}</p> : null}
        <p className="font-mono">{DRAFT_COPY.left(quota.remaining, quota.limit)}</p>
      </div>
    </div>
  );
}
