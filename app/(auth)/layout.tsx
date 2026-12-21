import { MorkLogo } from "@/app/_components/brand/mork-logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-10 px-6 py-16">
      <MorkLogo />
      {children}
    </main>
  );
}
