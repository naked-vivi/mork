import { AuthFrame } from "@/app/_components/auth/auth-frame";
import { AuthHeading } from "@/app/_components/auth/auth-heading";
import { AuthShell } from "@/app/_components/auth/auth-shell";
import { AuthSwitchPrompt } from "@/app/_components/auth/auth-switch-prompt";
import { AUTH_STEPS } from "@/app/_constants/auth-page";

type AuthStepPageProps = {
  step: AuthStep;
  email?: string;
  children: React.ReactNode;
};

export function AuthStepPage({ step, email, children }: AuthStepPageProps) {
  const copy = AUTH_STEPS[step];
  return (
    <AuthShell>
      <AuthFrame>
        <AuthHeading title={copy.title} description={copy.description} email={email} />
        <div className="mt-8">{children}</div>
        <AuthSwitchPrompt prompt={copy.footerPrompt} label={copy.footerLabel} href={copy.footerHref} />
      </AuthFrame>
    </AuthShell>
  );
}
