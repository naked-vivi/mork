import Link from "next/link";

type AuthCardProps = {
  title: string;
  description: string;
  footerText: string;
  footerLinkLabel: string;
  footerHref: string;
  children: React.ReactNode;
};

export function AuthCard({ title, description, footerText, footerLinkLabel, footerHref, children }: AuthCardProps) {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <section aria-labelledby="auth-title" className="flex flex-col gap-6 rounded-2xl border bg-surface p-6 sm:p-8">
        <header className="flex flex-col gap-1.5">
          <h1 id="auth-title" className="text-xl font-medium tracking-[-0.02em]">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </header>
        {children}
      </section>
      <p className="text-center text-sm text-muted-foreground">
        {footerText}{" "}
        <Link href={footerHref} className="text-foreground underline-offset-4 hover:underline">
          {footerLinkLabel}
        </Link>
      </p>
    </div>
  );
}
