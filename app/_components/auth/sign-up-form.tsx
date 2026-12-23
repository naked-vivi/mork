"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { AuthCheckbox } from "@/app/_components/auth/auth-checkbox";
import { AuthField } from "@/app/_components/auth/auth-field";
import { AuthSubmitButton } from "@/app/_components/auth/auth-submit-button";
import { NewPasswordFields } from "@/app/_components/auth/new-password-fields";
import { FieldGroup } from "@/app/_components/ui/field";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_FIELDS, AUTH_MODES } from "@/app/_constants/auth-page";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { authStepHref } from "@/app/_lib/redirect";
import { fullName, signUpSchema } from "@/app/_lib/schemas/auth";
import { notifyError } from "@/app/_lib/notify";

const LEGAL_LINK = "font-medium text-foreground underline underline-offset-2 hover:text-foreground/70";

export function SignUpForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { firstName: "", lastName: "", email: "", password: "", confirmPassword: "", acceptTerms: false },
  });

  const accepted = useWatch({ control: form.control, name: "acceptTerms" });

  const submit = form.handleSubmit(async ({ firstName, lastName, email, password }) => {
    const { error } = await authClient.signUp.email({ name: fullName(firstName, lastName), email, password });
    if (error) {
      notifyError(authErrorMessage(error));
      return;
    }
    router.push(authStepHref(AUTH.verifyEmailPath, email, redirectTo));
  });

  return (
    <form onSubmit={submit} noValidate>
      <FieldGroup className="gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <AuthField control={form.control} name="firstName" {...AUTH_FIELDS.firstName} required />
          <AuthField control={form.control} name="lastName" {...AUTH_FIELDS.lastName} />
        </div>
        <AuthField control={form.control} name="email" type="email" {...AUTH_FIELDS.email} required />
        <NewPasswordFields control={form.control} passwordName="password" confirmName="confirmPassword" />
        <div className="pt-2">
          <AuthCheckbox control={form.control} name="acceptTerms" required>
            {AUTH_FIELDS.consent.prefix}{" "}
            <Link href={AUTH.termsPath} className={LEGAL_LINK}>
              {AUTH_FIELDS.consent.terms}
            </Link>{" "}
            {AUTH_FIELDS.consent.joiner}{" "}
            <Link href={AUTH.privacyPath} className={LEGAL_LINK}>
              {AUTH_FIELDS.consent.privacy}
            </Link>
            .
          </AuthCheckbox>
        </div>
      </FieldGroup>
      <AuthSubmitButton label={AUTH_MODES.signUp.submit} pendingLabel={AUTH_MODES.signUp.submitting} pending={form.formState.isSubmitting} disabled={!accepted} />
    </form>
  );
}
