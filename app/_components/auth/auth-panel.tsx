"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { AuthDivider } from "@/app/_components/auth/auth-divider";
import { AuthFrame } from "@/app/_components/auth/auth-frame";
import { AuthHeading } from "@/app/_components/auth/auth-heading";
import { AuthSwitchPrompt } from "@/app/_components/auth/auth-switch-prompt";
import { SignInForm } from "@/app/_components/auth/sign-in-form";
import { SignUpForm } from "@/app/_components/auth/sign-up-form";
import { SocialAuthButtons } from "@/app/_components/auth/social-auth-buttons";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_MODES } from "@/app/_constants/auth-page";
import { EASE_OUT_EXPO } from "@/app/_constants/motion";
import { notifyError } from "@/app/_lib/notify";

type AuthPanelProps = {
  mode: AuthMode;
  redirectTo: string;
  socialProviders: EnabledSocialProviders;
  initialError: string | null;
  onSwitchMode: () => void;
};

export function AuthPanel({ mode, redirectTo, socialProviders, initialError, onSwitchMode }: AuthPanelProps) {
  const copy = AUTH_MODES[mode];
  useEffect(() => {
    if (initialError) notifyError(initialError, { id: AUTH.toastIds.urlError });
  }, [initialError]);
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
          <SocialAuthButtons verb={copy.socialVerb} redirectTo={redirectTo} enabled={socialProviders} />
          <AuthDivider />
          {mode === "signUp" ? <SignUpForm redirectTo={redirectTo} /> : <SignInForm redirectTo={redirectTo} />}
          <AuthSwitchPrompt prompt={copy.switchPrompt} label={copy.switchLabel} onClick={onSwitchMode} />
        </motion.div>
      </AnimatePresence>
    </AuthFrame>
  );
}
