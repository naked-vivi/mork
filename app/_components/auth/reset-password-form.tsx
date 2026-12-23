"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { AuthSubmitButton } from "@/app/_components/auth/auth-submit-button";
import { NewPasswordFields } from "@/app/_components/auth/new-password-fields";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_FIELDS, AUTH_STEPS, AUTH_SUCCESS, RESET_CODE_MISSING } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { clearResetCode, readResetCode } from "@/app/_lib/reset-code";
import { resetPasswordSchema } from "@/app/_lib/schemas/auth";
import { notifyError, notifySuccess } from "@/app/_lib/notify";

export function ResetPasswordForm({ email }: { email: string }) {
  const router = useRouter();
  const form = useForm<ResetPasswordInput>({ resolver: zodResolver(resetPasswordSchema), defaultValues: { password: "", confirmPassword: "" } });

  const submit = form.handleSubmit(async ({ password }) => {
    const otp = readResetCode(email);
    if (!otp) {
      notifyError(RESET_CODE_MISSING);
      return;
    }
    const { error: resetError } = await authClient.emailOtp.resetPassword({ email, otp, password });
    if (resetError) {
      notifyError(authErrorMessage(resetError));
      return;
    }
    clearResetCode();
    const { error: signInError } = await authClient.signIn.email({ email, password });
    notifySuccess(AUTH_SUCCESS.passwordReset);
    router.replace(signInError ? AUTH.loginPath : AUTH.homePath);
    router.refresh();
  });

  return (
    <form onSubmit={submit} noValidate>
      <NewPasswordFields control={form.control} passwordName="password" confirmName="confirmPassword" passwordCopy={AUTH_FIELDS.newPassword} />
      <AuthSubmitButton label={AUTH_STEPS.resetPassword.submit} pendingLabel={AUTH_STEPS.resetPassword.submitting} pending={form.formState.isSubmitting} />
    </form>
  );
}
