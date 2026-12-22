import { AuthShowcase } from "@/app/_components/auth/auth-showcase";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="min-h-dvh bg-background p-3 text-foreground">
      <div className="grid min-h-[calc(100dvh-1.5rem)] gap-6 lg:grid-cols-[0.94fr_1.06fr]">
        {children}
        <AuthShowcase />
      </div>
    </section>
  );
}
