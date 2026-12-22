"use client";

import { useId } from "react";
import { Controller, type Control, type FieldPathByValue, type FieldValues } from "react-hook-form";
import { RequiredMark } from "@/app/_components/shared/required-mark";
import { Field, FieldError, FieldLabel } from "@/app/_components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/app/_components/ui/input-group";

type AuthFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPathByValue<T, string>;
  label: string;
  type?: "text" | "email" | "password";
  autoComplete: string;
  placeholder: string;
  required?: boolean;
  trailing?: React.ReactNode;
  labelAside?: React.ReactNode;
};

export function AuthField<T extends FieldValues>({ control, name, label, type = "text", autoComplete, placeholder, required = false, trailing, labelAside }: AuthFieldProps<T>) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor={id}>
              <span>
                {label}
                {required ? <RequiredMark /> : null}
              </span>
            </FieldLabel>
            {labelAside}
          </div>
          <InputGroup className="h-auto min-h-11 rounded-md ring-0! duration-300 ease-in-out focus-within:border-brand! focus-within:has-aria-invalid:border-destructive!">
            <InputGroupInput
              {...field}
              id={id}
              type={type}
              autoComplete={autoComplete}
              placeholder={placeholder}
              required={required}
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.invalid ? errorId : undefined}
              className="h-auto self-stretch px-3.5 text-foreground"
            />
            {trailing ? <InputGroupAddon align="inline-end">{trailing}</InputGroupAddon> : null}
          </InputGroup>
          {fieldState.invalid ? <FieldError id={errorId} errors={[fieldState.error]} className="text-xs" /> : null}
        </Field>
      )}
    />
  );
}
