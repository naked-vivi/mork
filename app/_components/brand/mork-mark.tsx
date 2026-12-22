import { SITE } from "@/app/_constants/site";
import { cn } from "@/app/_lib/utils";

export function MorkMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-5 shrink-0", className)}>
      <rect width="32" height="32" rx="7" fill={SITE.iconBackground} />
      <g fill="var(--brand)">
        <rect x="2.45" y="13.75" width="2.6" height="4.5" rx="1.3" />
        <rect x="6.7" y="10" width="2.6" height="12" rx="1.3" />
        <rect x="22.7" y="10" width="2.6" height="12" rx="1.3" />
        <rect x="26.95" y="13.75" width="2.6" height="4.5" rx="1.3" />
      </g>
      <path
        d="M11.9 21.6V12.45a2.05 2.05 0 0 1 4.1 0v9.15M16 12.45a2.05 2.05 0 0 1 4.1 0v9.15"
        fill="none"
        stroke="#fafafa"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
