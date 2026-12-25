import { TbVolume } from "react-icons/tb";
import { AudioPlayer } from "@/app/_components/shared/audio-player";
import { DotSeparated } from "@/app/_components/shared/dot-separated";
import { WaveformBars } from "@/app/_components/shared/waveform-bars";
import { AUDIO_FORMAT_LABEL } from "@/app/_constants/generation";
import { LESSON_PLAYBACK } from "@/app/_constants/playback";
import { formatDuration } from "@/app/_lib/format";

type LessonAudioPanelProps = {
  lesson: Pick<PublicLesson, "audioUrl" | "durationSeconds" | "lines" | "slug">;
  audioRef?: React.Ref<HTMLAudioElement>;
  canPlayLines?: boolean;
};

export function LessonAudioPanel({ lesson, audioRef, canPlayLines = false }: LessonAudioPanelProps) {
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
        <div className="flex flex-col gap-2">
          <AudioPlayer src={lesson.audioUrl} label={LESSON_PLAYBACK.wholeDialogue} downloadName={`${lesson.slug}.wav`} audioRef={audioRef} />
          {canPlayLines ? <p className="text-xs text-muted-foreground">{LESSON_PLAYBACK.hint}</p> : null}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed px-4 py-3 text-sm text-muted-foreground">
          Audio for this lesson has not been generated yet. The script, romanization and vocabulary below are complete, so you can read along now.
        </p>
      )}
    </section>
  );
}
