"use client";

import { TbX } from "react-icons/tb";
import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { DRAFT_LIMITS, LESSON_NOTES_COPY } from "@/app/_constants/drafting";

type VocabularyRowProps = {
  word: VocabularyNote;
  index: number;
  language: string;
  dispatch: React.Dispatch<ScriptEditorAction>;
};

export function VocabularyRow({ word, index, language, dispatch }: VocabularyRowProps) {
  const update = (patch: Partial<VocabularyNote>) => dispatch({ type: "updateWord", index, patch });
  return (
    <li className="flex items-start gap-2">
      <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-3">
        <Input
          lang={language}
          aria-label={`${LESSON_NOTES_COPY.term} ${index + 1}`}
          placeholder={LESSON_NOTES_COPY.term}
          value={word.term}
          maxLength={DRAFT_LIMITS.maxTermLength}
          className="font-script"
          onChange={(event) => update({ term: event.target.value })}
        />
        <Input
          aria-label={`${LESSON_NOTES_COPY.romanization} ${index + 1}`}
          placeholder={LESSON_NOTES_COPY.romanization}
          value={word.romanization}
          maxLength={DRAFT_LIMITS.maxTermLength}
          onChange={(event) => update({ romanization: event.target.value })}
        />
        <Input
          aria-label={`${LESSON_NOTES_COPY.meaning} ${index + 1}`}
          placeholder={LESSON_NOTES_COPY.meaning}
          value={word.meaning}
          maxLength={DRAFT_LIMITS.maxTermLength}
          onChange={(event) => update({ meaning: event.target.value })}
        />
      </div>
      <Button type="button" variant="ghost" size="icon" aria-label={LESSON_NOTES_COPY.removeWord(index + 1)} onClick={() => dispatch({ type: "removeWord", index })}>
        <TbX aria-hidden="true" />
      </Button>
    </li>
  );
}
