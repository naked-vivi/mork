"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AuthField } from "@/app/_components/auth/auth-field";
import { AuthSubmitButton } from "@/app/_components/auth/auth-submit-button";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_FIELDS, AUTH_STEPS } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { authStepHref } from "@/app/_lib/redirect";
import { forgotPasswordSchema } from "@/app/_lib/schemas/auth";

export function ForgotPasswordForm({ defaultEmail }: { defaultEmail: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const form = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: defaultEmail } });

  const submit = form.handleSubmit(async ({ email }) => {
    setError(null);
    const { error: requestError } = await authClient.emailOtp.requestPasswordReset({ email });
    if (requestError) {
      setError(authErrorMessage(requestError));
      return;
    }
    router.push(authStepHref(AUTH.verifyResetPath, email));
  });

  return (
    <form onSubmit={submit} noValidate>
      <FormAlert message={error} className="mb-4" />
      <AuthField control={form.control} name="email" type="email" {...AUTH_FIELDS.email} required />
      <AuthSubmitButton label={AUTH_STEPS.forgotPassword.submit} pendingLabel={AUTH_STEPS.forgotPassword.submitting} pending={form.formState.isSubmitting} />
    </form>
  );
}
