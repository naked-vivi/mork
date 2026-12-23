"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { AuthSubmitButton } from "@/app/_components/auth/auth-submit-button";
import { OtpField } from "@/app/_components/auth/otp-field";
import { ResendCode } from "@/app/_components/auth/resend-code";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_STEPS, AUTH_SUCCESS, OTP_RESEND } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { authStepHref } from "@/app/_lib/redirect";
import { storeResetCode } from "@/app/_lib/reset-code";
import { otpSchema } from "@/app/_lib/schemas/auth";
import { notifyError, notifySuccess } from "@/app/_lib/notify";

const STEP_FOR: Readonly<Record<OtpPurpose, AuthStep>> = { "email-verification": "verifyEmail", "forget-password": "verifyReset" };

type OtpFormProps = {
  purpose: OtpPurpose;
  email: string;
  redirectTo: string;
};

export function OtpForm({ purpose, email, redirectTo }: OtpFormProps) {
  const router = useRouter();
  const copy = AUTH_STEPS[STEP_FOR[purpose]];
  const form = useForm<OtpInput>({ resolver: zodResolver(otpSchema), defaultValues: { otp: "" } });

  const verify = (otp: string) =>
    purpose === "email-verification"
      ? authClient.emailOtp.verifyEmail({ email, otp })
      : authClient.emailOtp.checkVerificationOtp({ email, otp, type: "forget-password" });

  const submit = form.handleSubmit(async ({ otp }) => {
    const { error: verifyError } = await verify(otp);
    if (verifyError) {
      notifyError(authErrorMessage(verifyError));
      form.resetField("otp");
      form.setFocus("otp");
      return;
    }
    if (purpose === "forget-password") {
      storeResetCode(email, otp);
      router.push(authStepHref(AUTH.resetPasswordPath, email));
      return;
    }
    notifySuccess(AUTH_SUCCESS.emailVerified);
    router.replace(redirectTo);
    router.refresh();
  });

  const resend = async (): Promise<boolean> => {
    const { error: sendError } =
      purpose === "email-verification"
        ? await authClient.emailOtp.sendVerificationOtp({ email, type: "email-verification" })
        : await authClient.emailOtp.requestPasswordReset({ email });
    if (sendError) {
      notifyError(authErrorMessage(sendError));
      return false;
    }
    form.resetField("otp");
    notifySuccess(OTP_RESEND.sent);
    return true;
  };

  const pending = form.formState.isSubmitting;
  return (
    <form onSubmit={submit} noValidate>
      <OtpField control={form.control} disabled={pending} onComplete={() => void submit()} />
      <AuthSubmitButton label={copy.submit} pendingLabel={copy.submitting} pending={pending} />
      <ResendCode onResend={resend} />
    </form>
  );
}
