"use client";

import { ArrowDown, ArrowUp, X } from "lucide-react";
import { SpeakerDot } from "@/app/_components/shared/speaker-dot";
import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { Textarea } from "@/app/_components/ui/textarea";
import { SCRIPT_LIMITS } from "@/app/_constants/generation";
import { speakerAfter } from "@/app/_lib/script-editor";

type ScriptLineRowProps = {
  line: ScriptLine;
  index: number;
  total: number;
  language: string;
  speakerName: string;
  speakers: readonly SpeakerProfile[];
  dispatch: React.Dispatch<ScriptEditorAction>;
};

export function ScriptLineRow({ line, index, total, language, speakerName, speakers, dispatch }: ScriptLineRowProps) {
  const update = (patch: Partial<Omit<ScriptLine, "id">>) => dispatch({ type: "updateLine", id: line.id, patch });
  const position = `Line ${index + 1}`;
  return (
    <li className="grid gap-3 px-4 py-4 sm:grid-cols-[2rem_8rem_1fr_auto] sm:items-start sm:px-5">
      <span className="hidden pt-2 font-mono text-xs text-muted-foreground sm:block">{String(index + 1).padStart(2, "0")}</span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="justify-start gap-2 self-start"
        aria-label={`${position}: spoken by ${speakerName}. Switch to the next speaker`}
        disabled={speakers.length < 2}
        onClick={() => update({ speaker: speakerAfter(speakers, line.speaker) })}
      >
        <SpeakerDot speaker={line.speaker} />
        <span className="truncate">{speakerName}</span>
      </Button>
      <div className="flex flex-col gap-2">
        <Textarea
          aria-label={`${position} text`}
          lang={language}
          value={line.text}
          maxLength={SCRIPT_LIMITS.maxLineLength}
          rows={2}
          placeholder="What this speaker says"
          className="min-h-16 font-script text-base"
          onChange={(event) => update({ text: event.target.value })}
        />
        <div className="grid gap-2 sm:grid-cols-2">
          <Input
            aria-label={`${position} romanization`}
            value={line.romanization ?? ""}
            placeholder="Romanization"
            className="h-8 text-sm"
            onChange={(event) => update({ romanization: event.target.value })}
          />
          <Input
            aria-label={`${position} translation`}
            value={line.translation ?? ""}
            placeholder="Translation"
            className="h-8 text-sm"
            onChange={(event) => update({ translation: event.target.value })}
          />
        </div>
      </div>
      <div className="flex gap-1 sm:flex-col">
        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Move ${position} up`} disabled={index === 0} onClick={() => dispatch({ type: "moveLine", id: line.id, offset: -1 })}>
          <ArrowUp />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Move ${position} down`}
          disabled={index === total - 1}
          onClick={() => dispatch({ type: "moveLine", id: line.id, offset: 1 })}
        >
          <ArrowDown />
        </Button>
        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${position}`} onClick={() => dispatch({ type: "removeLine", id: line.id })}>
          <X />
        </Button>
      </div>
    </li>
  );
}
