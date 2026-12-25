import { TbPlayerPauseFilled, TbPlayerPlayFilled } from "react-icons/tb";
import { SpeakerDot } from "@/app/_components/shared/speaker-dot";
import { Button } from "@/app/_components/ui/button";
import { LESSON_PLAYBACK } from "@/app/_constants/playback";
import { cn } from "@/app/_lib/utils";

type ScriptLineItemProps = {
  line: ScriptLine;
  lineNumber: number;
  speakerName: string;
  language: string;
  showRomanization?: boolean;
  showTranslation?: boolean;
  isActive?: boolean;
  isPlaying?: boolean;
  onPlay?: () => void;
};

export function ScriptLineItem({
  line,
  lineNumber,
  speakerName,
  language,
  showRomanization = true,
  showTranslation = true,
  isActive = false,
  isPlaying = false,
  onPlay,
}: ScriptLineItemProps) {
  const PlayIcon = isPlaying ? TbPlayerPauseFilled : TbPlayerPlayFilled;
  return (
    <li aria-current={isActive ? "true" : undefined} className={cn("flex items-start gap-3 px-5 py-5 transition-colors duration-300 ease-in-out", isActive && "bg-brand/15 dark:bg-brand/10")}>
      <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-[7rem_1fr] sm:gap-6">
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
      </div>
      {onPlay ? (
        <Button
          type="button"
          variant={isPlaying ? "brand" : "outline"}
          size="icon"
          aria-label={isPlaying ? LESSON_PLAYBACK.stopLine(lineNumber, speakerName) : LESSON_PLAYBACK.playLine(lineNumber, speakerName)}
          aria-pressed={isPlaying}
          onClick={onPlay}
        >
          <PlayIcon aria-hidden="true" />
        </Button>
      ) : null}
    </li>
  );
}
