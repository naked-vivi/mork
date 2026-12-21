import { cn } from "@/app/_lib/utils";

export function SpeakerDot({ speaker, className }: { speaker: SpeakerKey; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-2 shrink-0 rounded-full", speaker === "A" ? "bg-speaker-a" : "bg-speaker-b", className)}
    />
  );
}
