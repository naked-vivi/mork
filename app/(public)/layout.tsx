import Link from "next/link";
import { MorkLogo } from "@/app/_components/brand/mork-logo";
import { Container } from "@/app/_components/shared/container";
import { ThemeToggle } from "@/app/_components/shared/theme-toggle";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b">
        <Container className="flex h-14 max-w-3xl items-center justify-between">
          <MorkLogo />
          <ThemeToggle />
        </Container>
      </header>
      <main id="main" className="flex-1 py-12">
        <Container className="flex max-w-3xl flex-col gap-10">{children}</Container>
      </main>
      <footer className="border-t">
        <Container className="flex h-14 max-w-3xl items-center text-xs text-muted-foreground">
          <p>
            Shared with{" "}
            <Link href="/" className="text-foreground underline-offset-4 hover:underline">
              mork
            </Link>
            , dialogue audio for language teachers.
          </p>
        </Container>
      </footer>
    </div>
  );
}
