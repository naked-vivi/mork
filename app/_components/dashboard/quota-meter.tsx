import { Progress } from "@/app/_components/ui/progress";
import { formatResetTime } from "@/app/_lib/format";
import { cn } from "@/app/_lib/utils";

export function QuotaMeter({ quota, className }: { quota: DailyQuota; className?: string }) {
  const percent = quota.limit === 0 ? 100 : Math.round((quota.used / quota.limit) * 100);
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="text-muted-foreground">Generations today</span>
        <span className="font-mono">
          {quota.used}/{quota.limit}
        </span>
      </div>
      <Progress value={percent} aria-label={`${quota.used} of ${quota.limit} generations used today`} />
      <span className="text-xs text-muted-foreground">Resets at {formatResetTime(quota.resetsAt)}</span>
    </div>
  );
}
