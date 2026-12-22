"use client";

import { useState } from "react";
import { ScriptLineItem } from "@/app/_components/lesson/script-line-item";
import { Label } from "@/app/_components/ui/label";
import { Switch } from "@/app/_components/ui/switch";
import { speakerNameOf } from "@/app/_lib/labels";

type LessonScriptViewProps = {
  lesson: Pick<PublicLesson, "lines" | "speakers" | "language">;
};

export function LessonScriptView({ lesson }: LessonScriptViewProps) {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  return (
    <section aria-labelledby="script-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="script-title" className="text-base font-medium">
          Script
        </h2>
        <div className="flex flex-wrap gap-5">
          <div className="flex items-center gap-2">
            <Switch id="toggle-romanization" checked={showRomanization} onCheckedChange={setShowRomanization} />
            <Label htmlFor="toggle-romanization" className="text-sm font-normal text-muted-foreground">
              Romanization
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id="toggle-translation" checked={showTranslation} onCheckedChange={setShowTranslation} />
            <Label htmlFor="toggle-translation" className="text-sm font-normal text-muted-foreground">
              Translation
            </Label>
          </div>
        </div>
      </div>
      <ol className="divide-y overflow-hidden rounded-2xl border bg-surface">
        {lesson.lines.map((line) => (
          <ScriptLineItem
            key={line.id}
            line={line}
            speakerName={speakerNameOf(lesson.speakers, line.speaker)}
            language={lesson.language}
            showRomanization={showRomanization}
            showTranslation={showTranslation}
          />
        ))}
      </ol>
    </section>
  );
}
