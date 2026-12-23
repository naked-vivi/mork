"use client";

import { TbKey, TbLoader2 } from "react-icons/tb";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FacebookMark } from "@/app/_components/brand/facebook-mark";
import { GoogleMark } from "@/app/_components/brand/google-mark";
import { ChangePasswordForm } from "@/app/_components/settings/change-password-form";
import { SignInMethodRow } from "@/app/_components/settings/sign-in-method-row";
import { Button } from "@/app/_components/ui/button";
import { SIGN_IN_METHODS } from "@/app/_constants/account";
import { AUTH } from "@/app/_constants/auth";
import { SOCIAL_PROVIDERS } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { authStepHref } from "@/app/_lib/redirect";
import { notifyError, notifySuccess } from "@/app/_lib/notify";

const ICONS: Readonly<Record<SocialProviderId, React.ReactNode>> = {
  google: <GoogleMark className="size-4" />,
  facebook: <FacebookMark className="size-4" />,
};

type SignInMethodsProps = {
  email: string;
  accounts: readonly SignInAccount[];
  enabled: EnabledSocialProviders;
  notice: SettingsNotice | null;
};

export function SignInMethods({ email, accounts, enabled, notice }: SignInMethodsProps) {
  const router = useRouter();
  const [changing, setChanging] = useState(false);
  const [pending, setPending] = useState<SocialProviderId | null>(null);
  useEffect(() => {
    if (notice?.tone === "error") notifyError(notice.message, { id: AUTH.toastIds.urlError });
    if (notice?.tone === "success") notifySuccess(notice.message, { id: AUTH.toastIds.urlSuccess });
  }, [notice]);
  const accountFor = (providerId: string) => accounts.find((account) => account.providerId === providerId);
  const hasPassword = Boolean(accountFor("credential"));
  const onlyOne = accounts.length <= 1;

  const connect = async (provider: SocialProviderId) => {
    setPending(provider);
    const { error: linkError } = await authClient.linkSocial({
      provider,
      callbackURL: `${AUTH.settingsPath}?${AUTH.linkedParam}=${provider}`,
      errorCallbackURL: AUTH.settingsPath,
    });
    if (linkError) {
      setPending(null);
      notifyError(authErrorMessage(linkError));
    }
  };

  const disconnect = async (provider: SocialProviderId, accountId: string, label: string) => {
    setPending(provider);
    const { error: unlinkError } = await authClient.unlinkAccount({ accountId });
    setPending(null);
    if (unlinkError) {
      notifyError(authErrorMessage(unlinkError));
      return;
    }
    notifySuccess(`${label} ${SIGN_IN_METHODS.unlinkedSuffix}`);
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="divide-y overflow-hidden rounded-xl border bg-surface">
        <div>
          <SignInMethodRow
            icon={<TbKey aria-hidden="true" className="size-4 text-muted-foreground" />}
            label={SIGN_IN_METHODS.password.label}
            status={hasPassword ? email : SIGN_IN_METHODS.password.noPassword}
            action={
              hasPassword ? (
                <Button type="button" variant="outline" size="sm" aria-expanded={changing} onClick={() => setChanging((open) => !open)}>
                  {changing ? SIGN_IN_METHODS.password.cancel : SIGN_IN_METHODS.password.change}
                </Button>
              ) : (
                <Button asChild variant="outline" size="sm">
                  <Link href={authStepHref(AUTH.forgotPasswordPath, email)}>{SIGN_IN_METHODS.password.add}</Link>
                </Button>
              )
            }
          />
          {changing ? <ChangePasswordForm onDone={() => setChanging(false)} /> : null}
        </div>
        {SOCIAL_PROVIDERS.map(({ id, label }) => {
          const linked = accountFor(id);
          const connected = Boolean(linked);
          const status = connected ? (onlyOne ? SIGN_IN_METHODS.onlyMethod : SIGN_IN_METHODS.connected) : enabled[id] ? SIGN_IN_METHODS.notConnected : SIGN_IN_METHODS.notSetUp;
          return (
            <SignInMethodRow
              key={id}
              icon={ICONS[id]}
              label={label}
              status={status}
              action={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={pending !== null || (connected ? onlyOne : !enabled[id])}
                  aria-busy={pending === id}
                  onClick={() => (linked ? disconnect(id, linked.id, label) : connect(id))}
                >
                  {pending === id ? <TbLoader2 data-icon="inline-start" className="animate-spin" /> : null}
                  {connected ? SIGN_IN_METHODS.disconnect : SIGN_IN_METHODS.connect}
                </Button>
              }
            />
          );
        })}
      </div>
    </div>
  );
}
