import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
};

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed px-6 py-16 text-center">
      <span className="flex size-10 items-center justify-center rounded-full border bg-surface">
        <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
      </span>
      <div className="flex max-w-sm flex-col gap-1.5">
        <h2 className="text-base font-medium">{title}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}
