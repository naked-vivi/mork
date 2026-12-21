"use client";

import { useState } from "react";
import { SpeakerDot } from "@/app/_components/shared/speaker-dot";
import { Label } from "@/app/_components/ui/label";
import { Switch } from "@/app/_components/ui/switch";

type LessonScriptViewProps = {
  lesson: Pick<PublicLesson, "lines" | "speakers" | "language">;
};

export function LessonScriptView({ lesson }: LessonScriptViewProps) {
  const [showRomanization, setShowRomanization] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const speakerName = (key: SpeakerKey) => lesson.speakers.find((speaker) => speaker.key === key)?.name ?? key;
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
          <li key={line.id} className="grid gap-2 px-5 py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <span className="flex items-center gap-2 self-start pt-1 text-sm text-muted-foreground">
              <SpeakerDot speaker={line.speaker} />
              {speakerName(line.speaker)}
            </span>
            <div className="flex flex-col gap-1.5">
              <p lang={lesson.language} className="font-script text-xl leading-relaxed">
                {line.text}
              </p>
              {showRomanization && line.romanization ? <p className="text-sm text-muted-foreground">{line.romanization}</p> : null}
              {showTranslation && line.translation ? <p className="text-sm">{line.translation}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
