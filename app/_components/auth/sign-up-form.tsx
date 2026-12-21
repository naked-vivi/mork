"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { FormTextField } from "@/app/_components/auth/form-text-field";
import { Button } from "@/app/_components/ui/button";
import { AUTH } from "@/app/_constants/auth";
import { authClient } from "@/app/_lib/auth-client";
import { authErrorMessage } from "@/app/_lib/auth-errors";
import { signUpSchema } from "@/app/_lib/schemas/auth";

export function SignUpForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({ resolver: zodResolver(signUpSchema), defaultValues: { name: "", email: "", password: "" } });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    const { error } = await authClient.signUp.email(values);
    if (error) {
      setFormError(authErrorMessage(error));
      return;
    }
    router.replace(redirectTo);
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <FormAlert message={formError} />
      <FormTextField id="name" label="Name" autoComplete="name" registration={register("name")} error={errors.name?.message} />
      <FormTextField id="email" label="Email" type="email" autoComplete="email" registration={register("email")} error={errors.email?.message} />
      <FormTextField
        id="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        registration={register("password")}
        error={errors.password?.message}
        description={`At least ${AUTH.minPasswordLength} characters.`}
      />
      <Button type="submit" variant="brand" size="lg" className="h-10" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 data-icon="inline-start" className="animate-spin" /> : null}
        {isSubmitting ? "Creating account" : "Create account"}
      </Button>
    </form>
  );
}
