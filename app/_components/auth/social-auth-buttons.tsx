"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { FacebookMark } from "@/app/_components/brand/facebook-mark";
import { GoogleMark } from "@/app/_components/brand/google-mark";
import { PillButton } from "@/app/_components/shared/pill-button";
import { AUTH } from "@/app/_constants/auth";
import { SOCIAL_ERROR_MESSAGE, SOCIAL_PROVIDERS } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";

const ICONS: Readonly<Record<SocialProviderId, React.ReactNode>> = {
  google: <GoogleMark className="size-4 shrink-0" />,
  facebook: <FacebookMark className="size-4 shrink-0" />,
};

type SocialAuthButtonsProps = {
  verb: string;
  redirectTo: string;
  enabled: EnabledSocialProviders;
  onError: (message: string) => void;
};

export function SocialAuthButtons({ verb, redirectTo, enabled, onError }: SocialAuthButtonsProps) {
  const [pending, setPending] = useState<SocialProviderId | null>(null);

  const start = async (provider: SocialProviderId) => {
    setPending(provider);
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: redirectTo,
      errorCallbackURL: `${AUTH.loginPath}?${AUTH.errorParam}=social`,
    });
    if (error) {
      setPending(null);
      onError(SOCIAL_ERROR_MESSAGE);
    }
  };

  return (
    <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-3 sm:gap-4">
      {SOCIAL_PROVIDERS.map(({ id, label }) => (
        <PillButton
          key={id}
          variant="outline"
          label={`${verb} ${label}`}
          icon={pending === id ? <Loader2 aria-hidden="true" className="size-4 shrink-0 animate-spin" /> : ICONS[id]}
          disabled={!enabled[id] || pending !== null}
          busy={pending === id}
          title={enabled[id] ? undefined : `${label} sign-in is not set up yet`}
          className="w-full"
          onClick={() => start(id)}
        />
      ))}
    </div>
  );
}
