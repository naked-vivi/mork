"use client";

import type { Control, FieldPathByValue, FieldValues } from "react-hook-form";
import { PasswordField } from "@/app/_components/auth/password-field";
import { AUTH_FIELDS } from "@/app/_constants/auth-page";

type NewPasswordFieldsProps<T extends FieldValues> = {
  control: Control<T>;
  passwordName: FieldPathByValue<T, string>;
  confirmName: FieldPathByValue<T, string>;
  passwordCopy?: PasswordFieldCopy;
};

export function NewPasswordFields<T extends FieldValues>({ control, passwordName, confirmName, passwordCopy = AUTH_FIELDS.password }: NewPasswordFieldsProps<T>) {
  return (
    <div className="grid items-start gap-4 sm:grid-cols-2">
      <PasswordField control={control} name={passwordName} autoComplete="new-password" copy={passwordCopy} />
      <PasswordField control={control} name={confirmName} autoComplete="new-password" copy={AUTH_FIELDS.confirmPassword} />
    </div>
  );
}
