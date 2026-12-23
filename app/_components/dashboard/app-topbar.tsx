import { ThemeToggle } from "@/app/_components/shared/theme-toggle";
import { Separator } from "@/app/_components/ui/separator";
import { SidebarTrigger } from "@/app/_components/ui/sidebar";

export function AppTopbar({ quota }: { quota: DailyQuota }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b bg-background px-4">
      <SidebarTrigger aria-label="Toggle sidebar" />
      <Separator orientation="vertical" className="data-vertical:h-4 data-vertical:self-center" />
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="font-mono text-foreground">
          {quota.remaining}/{quota.limit}
        </span>
        generations left today
      </p>
      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  );
}
