"use client";

import { useId } from "react";
import { Controller, type Control, type FieldPathByValue, type FieldValues } from "react-hook-form";
import { RequiredMark } from "@/app/_components/shared/required-mark";
import { Checkbox } from "@/app/_components/ui/checkbox";
import { Field, FieldContent, FieldError, FieldLabel } from "@/app/_components/ui/field";

type AuthCheckboxProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPathByValue<T, boolean>;
  required?: boolean;
  children: React.ReactNode;
};

export function AuthCheckbox<T extends FieldValues>({ control, name, required = false, children }: AuthCheckboxProps<T>) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field orientation="horizontal" data-invalid={fieldState.invalid}>
          <Checkbox
            ref={field.ref}
            id={id}
            name={field.name}
            checked={field.value}
            onCheckedChange={(checked) => field.onChange(checked === true)}
            onBlur={field.onBlur}
            required={required}
            aria-invalid={fieldState.invalid}
            aria-describedby={fieldState.invalid ? errorId : undefined}
            className="cursor-pointer duration-300 ease-in-out focus-visible:border-brand focus-visible:ring-0 aria-invalid:ring-0"
          />
          <FieldContent>
            <FieldLabel htmlFor={id} className="block cursor-pointer text-[13px] leading-5 font-normal text-muted-foreground">
              {children}
              {required ? <RequiredMark /> : null}
            </FieldLabel>
            {fieldState.invalid ? <FieldError id={errorId} errors={[fieldState.error]} className="text-xs" /> : null}
          </FieldContent>
        </Field>
      )}
    />
  );
}
