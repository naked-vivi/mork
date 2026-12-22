import { cn } from "cn";

export function DotSeparator({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block size-[max(5px,0.22em)] shrink-0 rounded-full bg-current align-middle opacity-50", className)} />;
}
