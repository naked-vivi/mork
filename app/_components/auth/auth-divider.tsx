export function AuthDivider() {
  return (
    <div className="my-6 flex items-center gap-4 text-xs font-medium text-foreground/40">
      <div aria-hidden="true" className="h-px flex-1 bg-foreground/10" />
      or
      <div aria-hidden="true" className="h-px flex-1 bg-foreground/10" />
    </div>
  );
}
