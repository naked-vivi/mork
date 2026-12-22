"use client";

import { useState } from "react";
import type { Control, FieldPathByValue, FieldValues } from "react-hook-form";
import { VscEye, VscEyeClosed } from "react-icons/vsc";
import { AuthField } from "@/app/_components/auth/auth-field";
import { InputGroupButton } from "@/app/_components/ui/input-group";
import { AUTH_FIELDS } from "@/app/_constants/auth-page";

type PasswordFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPathByValue<T, string>;
  autoComplete: "current-password" | "new-password";
  copy?: PasswordFieldCopy;
  labelAside?: React.ReactNode;
};

export function PasswordField<T extends FieldValues>({ control, name, autoComplete, copy = AUTH_FIELDS.password, labelAside }: PasswordFieldProps<T>) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? VscEyeClosed : VscEye;
  return (
    <AuthField
      control={control}
      name={name}
      label={copy.label}
      type={visible ? "text" : "password"}
      autoComplete={autoComplete}
      placeholder={copy.placeholder}
      required
      labelAside={labelAside}
      trailing={
        <InputGroupButton
          size="icon-sm"
          onClick={() => setVisible((shown) => !shown)}
          aria-label={copy.toggleLabel}
          aria-pressed={visible}
          className="cursor-pointer rounded-full text-muted-foreground hover:text-foreground"
        >
          <Icon aria-hidden="true" className="size-[18px]" />
        </InputGroupButton>
      }
    />
  );
}
