"use client";

import { LessonAudioPanel } from "@/app/_components/lesson/lesson-audio-panel";
import { LessonScriptView } from "@/app/_components/lesson/lesson-script-view";
import { useLessonPlayback } from "@/app/_hooks/use-lesson-playback";

type LessonPlaybackProps = {
  lesson: Pick<PublicLesson, "audioUrl" | "durationSeconds" | "lines" | "speakers" | "language" | "slug" | "lineTimings">;
};

export function LessonPlayback({ lesson }: LessonPlaybackProps) {
  const { audioRef, activeLineId, soloLineId, playLine } = useLessonPlayback(lesson.lineTimings);
  const playableLineIds = new Set(lesson.audioUrl ? lesson.lineTimings.map((timing) => timing.lineId) : []);
  return (
    <>
      <LessonAudioPanel lesson={lesson} audioRef={audioRef} canPlayLines={playableLineIds.size > 0} />
      <LessonScriptView lesson={lesson} playableLineIds={playableLineIds} activeLineId={activeLineId} playingLineId={soloLineId} onPlayLine={playLine} />
    </>
  );
}
