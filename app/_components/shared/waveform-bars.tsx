import { SPEAKER_COLOR_CLASS } from "@/app/_constants/voices";
import { speakerWaveform } from "@/app/_lib/waveform";
import { cn } from "@/app/_lib/utils";

type WaveformBarsProps = {
  lines: readonly Pick<ScriptLine, "speaker" | "text">[];
  barsPerLine?: number;
  className?: string;
};

export function WaveformBars({ lines, barsPerLine = 9, className }: WaveformBarsProps) {
  return (
    <div aria-hidden="true" className={cn("flex h-10 items-center gap-[3px]", className)}>
      {speakerWaveform(lines, barsPerLine).map((bar, index) => (
        <span
          key={index}
          className={cn("w-[3px] shrink-0 rounded-full", SPEAKER_COLOR_CLASS[bar.speaker])}
          style={{ height: `${Math.round(bar.height * 100)}%` }}
        />
      ))}
    </div>
  );
}
