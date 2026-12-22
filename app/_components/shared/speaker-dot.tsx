import { SPEAKER_COLOR_CLASS } from "@/app/_constants/voices";
import { cn } from "@/app/_lib/utils";

export function SpeakerDot({ speaker, className }: { speaker: SpeakerKey; className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block size-2 shrink-0 rounded-full", SPEAKER_COLOR_CLASS[speaker], className)} />;
}
