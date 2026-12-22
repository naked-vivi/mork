"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AuthDivider } from "@/app/_components/auth/auth-divider";
import { AuthFrame } from "@/app/_components/auth/auth-frame";
import { AuthHeading } from "@/app/_components/auth/auth-heading";
import { AuthSwitchPrompt } from "@/app/_components/auth/auth-switch-prompt";
import { SignInForm } from "@/app/_components/auth/sign-in-form";
import { SignUpForm } from "@/app/_components/auth/sign-up-form";
import { SocialAuthButtons } from "@/app/_components/auth/social-auth-buttons";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { AUTH_MODES } from "@/app/_constants/auth-page";
import { EASE_OUT_EXPO } from "@/app/_constants/motion";

type AuthPanelProps = {
  mode: AuthMode;
  redirectTo: string;
  socialProviders: EnabledSocialProviders;
  initialError: string | null;
  onSwitchMode: () => void;
};

export function AuthPanel({ mode, redirectTo, socialProviders, initialError, onSwitchMode }: AuthPanelProps) {
  const [error, setError] = useState<string | null>(initialError);
  const copy = AUTH_MODES[mode];
  const switchMode = () => {
    setError(null);
    onSwitchMode();
  };
  return (
    <AuthFrame>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        >
          <AuthHeading title={copy.title} description={copy.description} />
          <SocialAuthButtons verb={copy.socialVerb} redirectTo={redirectTo} enabled={socialProviders} onError={setError} />
          <AuthDivider />
          <div className="mb-4">
            <FormAlert message={error} />
          </div>
          {mode === "signUp" ? <SignUpForm redirectTo={redirectTo} onError={setError} /> : <SignInForm redirectTo={redirectTo} onError={setError} />}
          <AuthSwitchPrompt prompt={copy.switchPrompt} label={copy.switchLabel} onClick={switchMode} />
        </motion.div>
      </AnimatePresence>
    </AuthFrame>
  );
}
