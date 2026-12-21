import { cn } from "@/app/_lib/utils";

export function MorkMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={cn("size-5 shrink-0", className)}>
      <rect x="4" y="3" width="4.5" height="14" rx="2.25" fill="var(--brand)" />
      <rect x="11.5" y="6.5" width="4.5" height="7" rx="2.25" fill="currentColor" />
    </svg>
  );
}
