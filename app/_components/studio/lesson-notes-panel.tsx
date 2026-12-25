"use client";

import { TbPlus } from "react-icons/tb";
import { VocabularyRow } from "@/app/_components/studio/vocabulary-row";
import { Button } from "@/app/_components/ui/button";
import { Field, FieldLabel } from "@/app/_components/ui/field";
import { Input } from "@/app/_components/ui/input";
import { Textarea } from "@/app/_components/ui/textarea";
import { DRAFT_LIMITS, LESSON_NOTES_COPY } from "@/app/_constants/drafting";

type LessonNotesPanelProps = {
  state: Pick<ScriptEditorState, "level" | "summary" | "vocabulary" | "language">;
  dispatch: React.Dispatch<ScriptEditorAction>;
};

export function LessonNotesPanel({ state, dispatch }: LessonNotesPanelProps) {
  return (
    <section aria-labelledby="lesson-notes-title" className="flex flex-col gap-5 rounded-2xl border bg-surface p-4 sm:p-5">
      <div className="flex flex-col gap-1">
        <h2 id="lesson-notes-title" className="text-sm font-medium">
          {LESSON_NOTES_COPY.title}
        </h2>
        <p className="text-xs text-muted-foreground">{LESSON_NOTES_COPY.intro}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-[12rem_1fr]">
        <Field>
          <FieldLabel htmlFor="lesson-level">{LESSON_NOTES_COPY.levelLabel}</FieldLabel>
          <Input
            id="lesson-level"
            value={state.level}
            maxLength={DRAFT_LIMITS.maxLevelLength}
            placeholder={LESSON_NOTES_COPY.levelPlaceholder}
            onChange={(event) => dispatch({ type: "setLevel", level: event.target.value })}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="lesson-summary">{LESSON_NOTES_COPY.summaryLabel}</FieldLabel>
          <Textarea
            id="lesson-summary"
            rows={2}
            value={state.summary}
            maxLength={DRAFT_LIMITS.maxSummaryLength}
            placeholder={LESSON_NOTES_COPY.summaryPlaceholder}
            onChange={(event) => dispatch({ type: "setSummary", summary: event.target.value })}
          />
        </Field>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium">{LESSON_NOTES_COPY.vocabularyLabel}</h3>
        {state.vocabulary.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {state.vocabulary.map((word, index) => (
              <VocabularyRow key={index} word={word} index={index} language={state.language} dispatch={dispatch} />
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">{LESSON_NOTES_COPY.empty}</p>
        )}
        <div>
          <Button type="button" variant="outline" disabled={state.vocabulary.length >= DRAFT_LIMITS.maxVocabulary} onClick={() => dispatch({ type: "addWord" })}>
            <TbPlus data-icon="inline-start" />
            {LESSON_NOTES_COPY.addWord}
          </Button>
        </div>
      </div>
    </section>
  );
}
