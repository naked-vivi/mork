import { Badge } from "@/app/_components/ui/badge";
import { jobStatusLabel } from "@/app/_lib/labels";
import { cn } from "@/app/_lib/utils";

const DOT_CLASS: Readonly<Record<GenerationJobStatus | "DRAFT", string>> = {
  DRAFT: "bg-muted-foreground",
  PENDING: "bg-muted-foreground",
  PROCESSING: "bg-speaker-a",
  COMPLETED: "bg-speaker-b",
  FAILED: "bg-destructive",
};

export function JobStatusBadge({ status }: { status: GenerationJobStatus | null }) {
  return (
    <Badge variant="outline" className="gap-1.5 font-normal text-muted-foreground">
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT_CLASS[status ?? "DRAFT"])} />
      {jobStatusLabel(status)}
    </Badge>
  );
}
