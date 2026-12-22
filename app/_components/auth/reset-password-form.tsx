"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AuthSubmitButton } from "@/app/_components/auth/auth-submit-button";
import { NewPasswordFields } from "@/app/_components/auth/new-password-fields";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_FIELDS, AUTH_STEPS, AUTH_SUCCESS, RESET_CODE_MISSING } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { clearResetCode, readResetCode } from "@/app/_lib/reset-code";
import { resetPasswordSchema } from "@/app/_lib/schemas/auth";

export function ResetPasswordForm({ email }: { email: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<ResetPasswordInput>({ resolver: zodResolver(resetPasswordSchema), defaultValues: { password: "", confirmPassword: "" } });

  const submit = form.handleSubmit(async ({ password }) => {
    setError(null);
    const otp = readResetCode(email);
    if (!otp) {
      setError(RESET_CODE_MISSING);
      return;
    }
    const { error: resetError } = await authClient.emailOtp.resetPassword({ email, otp, password });
    if (resetError) {
      setError(authErrorMessage(resetError));
      return;
    }
    clearResetCode();
    const { error: signInError } = await authClient.signIn.email({ email, password });
    toast.success(AUTH_SUCCESS.passwordReset);
    router.replace(signInError ? AUTH.loginPath : AUTH.homePath);
    router.refresh();
  });

  return (
    <form onSubmit={submit} noValidate>
      <FormAlert message={error} className="mb-4" />
      <NewPasswordFields control={form.control} passwordName="password" confirmName="confirmPassword" passwordCopy={AUTH_FIELDS.newPassword} />
      <AuthSubmitButton label={AUTH_STEPS.resetPassword.submit} pendingLabel={AUTH_STEPS.resetPassword.submitting} pending={form.formState.isSubmitting} />
    </form>
  );
}
