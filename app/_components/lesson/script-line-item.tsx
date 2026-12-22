import { SpeakerDot } from "@/app/_components/shared/speaker-dot";

type ScriptLineItemProps = {
  line: ScriptLine;
  speakerName: string;
  language: string;
  showRomanization?: boolean;
  showTranslation?: boolean;
};

export function ScriptLineItem({ line, speakerName, language, showRomanization = true, showTranslation = true }: ScriptLineItemProps) {
  return (
    <li className="grid gap-2 px-5 py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
      <span className="flex items-center gap-2 self-start pt-1 text-sm text-muted-foreground">
        <SpeakerDot speaker={line.speaker} />
        {speakerName}
      </span>
      <div className="flex flex-col gap-1.5">
        <p lang={language} className="font-script text-xl leading-relaxed">
          {line.text}
        </p>
        {showRomanization && line.romanization ? <p className="text-sm text-muted-foreground">{line.romanization}</p> : null}
        {showTranslation && line.translation ? <p className="text-sm">{line.translation}</p> : null}
      </div>
    </li>
  );
}
