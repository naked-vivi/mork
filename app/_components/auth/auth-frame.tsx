export function AuthFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center rounded-md border border-foreground/10 bg-background px-6 py-14 sm:py-16 lg:px-14 xl:px-20 dark:border-white/5">
      <div className="mx-auto w-full max-w-[460px]">{children}</div>
    </div>
  );
}
