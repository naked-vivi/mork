import type { UseFormRegisterReturn } from "react-hook-form";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/app/_components/ui/field";
import { Input } from "@/app/_components/ui/input";

type FormTextFieldProps = {
  id: string;
  label: string;
  type?: "text" | "email" | "password";
  autoComplete: string;
  registration: UseFormRegisterReturn;
  error?: string;
  description?: string;
};

export function FormTextField({ id, label, type = "text", autoComplete, registration, error, description }: FormTextFieldProps) {
  const describedBy = [description ? `${id}-description` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input id={id} type={type} autoComplete={autoComplete} aria-invalid={Boolean(error)} aria-describedby={describedBy} className="h-10" {...registration} />
      {description && !error ? <FieldDescription id={`${id}-description`}>{description}</FieldDescription> : null}
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </Field>
  );
}
