import { AuthShell } from "@/app/_components/auth/auth-shell";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main id="main" className="no-scrollbar relative h-dvh overflow-y-auto">
      <AuthShell>{children}</AuthShell>
    </main>
  );
}
