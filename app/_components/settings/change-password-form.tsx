"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AuthSubmitButton } from "@/app/_components/auth/auth-submit-button";
import { NewPasswordFields } from "@/app/_components/auth/new-password-fields";
import { PasswordField } from "@/app/_components/auth/password-field";
import { FieldGroup } from "@/app/_components/ui/field";
import { CHANGE_PASSWORD } from "@/app/_constants/account";
import { AUTH_FIELDS } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { changePasswordSchema } from "@/app/_lib/schemas/auth";
import { notifyError, notifySuccess } from "@/app/_lib/notify";

export function ChangePasswordForm({ onDone }: { onDone: () => void }) {
  const form = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", password: "", confirmPassword: "" },
  });

  const submit = form.handleSubmit(async ({ currentPassword, password }) => {
    const { error: changeError } = await authClient.changePassword({ currentPassword, newPassword: password, revokeOtherSessions: true });
    if (changeError) {
      notifyError(authErrorMessage(changeError));
      return;
    }
    notifySuccess(CHANGE_PASSWORD.success);
    form.reset();
    onDone();
  });

  return (
    <form onSubmit={submit} noValidate className="border-t px-4 pt-4 pb-5">
      <FieldGroup className="gap-4">
        <PasswordField control={form.control} name="currentPassword" autoComplete="current-password" copy={CHANGE_PASSWORD.current} />
        <NewPasswordFields control={form.control} passwordName="password" confirmName="confirmPassword" passwordCopy={AUTH_FIELDS.newPassword} />
      </FieldGroup>
      <AuthSubmitButton label={CHANGE_PASSWORD.submit} pendingLabel={CHANGE_PASSWORD.submitting} pending={form.formState.isSubmitting} />
    </form>
  );
}
