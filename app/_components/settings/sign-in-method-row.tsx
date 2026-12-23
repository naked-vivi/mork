type SignInMethodRowProps = {
  icon: React.ReactNode;
  label: string;
  status: string;
  action: React.ReactNode;
};

export function SignInMethodRow({ icon, label, status, action }: SignInMethodRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 px-4 py-3.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background">{icon}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-sm font-medium">{label}</span>
        <span className="truncate text-xs text-muted-foreground">{status}</span>
      </span>
      {action}
    </div>
  );
}
