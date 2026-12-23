import { TbDownload, TbVolume } from "react-icons/tb";
import { DotSeparated } from "@/app/_components/shared/dot-separated";
import { Button } from "@/app/_components/ui/button";
import { WaveformBars } from "@/app/_components/shared/waveform-bars";
import { AUDIO_FORMAT_LABEL } from "@/app/_constants/generation";
import { formatDuration } from "@/app/_lib/format";

type LessonAudioPanelProps = {
  lesson: Pick<PublicLesson, "audioUrl" | "durationSeconds" | "lines" | "slug">;
};

export function LessonAudioPanel({ lesson }: LessonAudioPanelProps) {
  return (
    <section aria-labelledby="audio-title" className="flex flex-col gap-4 rounded-2xl border bg-surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 id="audio-title" className="flex items-center gap-2 text-sm font-medium">
          <TbVolume aria-hidden="true" className="size-4 text-muted-foreground" />
          Lesson audio
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          {lesson.durationSeconds === null ? <DotSeparated items={AUDIO_FORMAT_LABEL} /> : formatDuration(lesson.durationSeconds)}
        </span>
      </div>
      <WaveformBars lines={lesson.lines} barsPerLine={8} className="overflow-hidden" />
      {lesson.audioUrl ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <audio controls preload="metadata" src={lesson.audioUrl} className="w-full" aria-label="Play the whole dialogue" />
          <Button asChild variant="outline" size="sm">
            <a href={lesson.audioUrl} download={`${lesson.slug}.wav`}>
              <TbDownload data-icon="inline-start" />
              WAV
            </a>
          </Button>
        </div>
      ) : (
        <p className="rounded-lg border border-dashed px-4 py-3 text-sm text-muted-foreground">
          Audio for this lesson has not been generated yet. The script, romanization and vocabulary below are complete, so you can read along now.
        </p>
      )}
    </section>
  );
}
