"use client";

import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useId } from "react";
import { type Control, Controller } from "react-hook-form";
import { RequiredMark } from "@/app/_components/shared/required-mark";
import { Field, FieldError, FieldLabel } from "@/app/_components/ui/field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/app/_components/ui/input-otp";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_FIELDS } from "@/app/_constants/auth-page";

const SLOT_INDEXES = Array.from({ length: AUTH.otpLength }, (_, index) => index);

type OtpFieldProps = {
  control: Control<OtpInput>;
  disabled: boolean;
  onComplete: () => void;
};

export function OtpField({ control, disabled, onComplete }: OtpFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <Controller
      control={control}
      name="otp"
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>
            <span>
              {AUTH_FIELDS.otp.label}
              <RequiredMark />
            </span>
          </FieldLabel>
          <InputOTP
            {...field}
            id={id}
            maxLength={AUTH.otpLength}
            pattern={REGEXP_ONLY_DIGITS}
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            required
            disabled={disabled}
            onComplete={onComplete}
            aria-invalid={fieldState.invalid}
            aria-describedby={fieldState.invalid ? errorId : undefined}
            containerClassName="w-full"
          >
            <InputOTPGroup className="w-full gap-2 sm:gap-3">
              {SLOT_INDEXES.map((index) => (
                <InputOTPSlot
                  key={index}
                  index={index}
                  aria-invalid={fieldState.invalid}
                  className="h-12 flex-1 rounded-md border text-lg font-medium text-foreground duration-300 ease-in-out first:rounded-md last:rounded-md sm:h-14 data-[active=true]:border-brand data-[active=true]:ring-0 data-[active=true]:aria-invalid:ring-0"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
          {fieldState.invalid ? <FieldError id={errorId} errors={[fieldState.error]} className="text-xs" /> : null}
        </Field>
      )}
    />
  );
}
