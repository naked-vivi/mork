"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { AuthField } from "@/app/_components/auth/auth-field";
import { AuthSubmitButton } from "@/app/_components/auth/auth-submit-button";
import { ForgotPasswordLink } from "@/app/_components/auth/forgot-password-link";
import { PasswordField } from "@/app/_components/auth/password-field";
import { FieldGroup } from "@/app/_components/ui/field";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_FIELDS, AUTH_MODES } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { authStepHref } from "@/app/_lib/redirect";
import { signInSchema } from "@/app/_lib/schemas/auth";
import { notifyError } from "@/app/_lib/notify";

const EMAIL_NOT_VERIFIED = "EMAIL_NOT_VERIFIED";

export function SignInForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const form = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const submit = form.handleSubmit(async (values) => {
    const { error } = await authClient.signIn.email(values);
    if (error?.code === EMAIL_NOT_VERIFIED) {
      router.push(authStepHref(AUTH.verifyEmailPath, values.email, redirectTo));
      return;
    }
    if (error) {
      notifyError(authErrorMessage(error));
      return;
    }
    router.replace(redirectTo);
    router.refresh();
  });

  return (
    <form onSubmit={submit} noValidate>
      <FieldGroup className="gap-4">
        <AuthField control={form.control} name="email" type="email" {...AUTH_FIELDS.email} required />
        <PasswordField control={form.control} name="password" autoComplete="current-password" labelAside={<ForgotPasswordLink control={form.control} />} />
      </FieldGroup>
      <AuthSubmitButton label={AUTH_MODES.signIn.submit} pendingLabel={AUTH_MODES.signIn.submitting} pending={form.formState.isSubmitting} />
    </form>
  );
}
