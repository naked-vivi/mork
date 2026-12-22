"use client";

import { useState } from "react";
import { AuthPanel } from "@/app/_components/auth/auth-panel";
import { AuthShell } from "@/app/_components/auth/auth-shell";
import { AUTH_MODES } from "@/app/_constants/auth-page";
import { SITE } from "@/app/_constants/site";
import { withRedirectParam } from "@/app/_lib/redirect";

type AuthSectionProps = {
  initialMode: AuthMode;
  redirectTo: string;
  socialProviders: EnabledSocialProviders;
  initialError: string | null;
};

export function AuthSection({ initialMode, redirectTo, socialProviders, initialError }: AuthSectionProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const switchMode = () => {
    const next: AuthMode = mode === "signUp" ? "signIn" : "signUp";
    setMode(next);
    window.history.replaceState(null, "", withRedirectParam(AUTH_MODES[next].path, redirectTo));
    document.title = `${AUTH_MODES[next].title} · ${SITE.name}`;
  };
  return (
    <AuthShell>
      <AuthPanel mode={mode} redirectTo={redirectTo} socialProviders={socialProviders} initialError={initialError} onSwitchMode={switchMode} />
    </AuthShell>
  );
}
