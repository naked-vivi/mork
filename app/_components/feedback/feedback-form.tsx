"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { TbLoader2, TbSend } from "react-icons/tb";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { AuthCheckbox } from "@/app/_components/auth/auth-checkbox";
import { AuthField } from "@/app/_components/auth/auth-field";
import { RatingInput } from "@/app/_components/feedback/rating-input";
import { RemoveFeedbackButton } from "@/app/_components/feedback/remove-feedback-button";
import { LanguageSelect } from "@/app/_components/shared/language-select";
import { RequiredMark } from "@/app/_components/shared/required-mark";
import { Button } from "@/app/_components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/_components/ui/field";
import { Textarea } from "@/app/_components/ui/textarea";
import { FEEDBACK_COPY, FEEDBACK_LIMITS } from "@/app/_constants/feedback";
import { notifyError, notifySuccess } from "@/app/_lib/notify";
import { feedbackSchema } from "@/app/_lib/schemas/feedback";
import { saveFeedbackAction } from "@/app/_server/actions/feedback-actions";

type FeedbackFormProps = {
  initial: OwnFeedback | null;
  defaultName: string;
};

export function FeedbackForm({ initial, defaultName }: FeedbackFormProps) {
  const router = useRouter();
  const id = useId();
  const [status, setStatus] = useState<FeedbackStatus | null>(initial?.status ?? null);
  const form = useForm<FeedbackInput>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      rating: initial?.rating ?? 0,
      quote: initial?.quote ?? "",
      name: initial?.name ?? defaultName,
      role: initial?.role ?? "",
      lang: initial?.lang ?? "en",
      consent: initial !== null,
    },
  });

  const submit = form.handleSubmit(async (values) => {
    const result = await saveFeedbackAction(values);
    if (!result.ok) {
      notifyError(result.error.message);
      return;
    }
    notifySuccess(status ? FEEDBACK_COPY.updated : FEEDBACK_COPY.sent);
    setStatus("pending");
    router.refresh();
  });

  const reset = () => {
    setStatus(null);
    form.reset({ rating: 0, quote: "", name: defaultName, role: "", lang: "en", consent: false });
  };

  const pending = form.formState.isSubmitting;
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      {status ? (
        <p role="status" className="rounded-lg border bg-surface px-4 py-3 text-sm">
          {status === "published" ? FEEDBACK_COPY.published : FEEDBACK_COPY.pending}
        </p>
      ) : null}
      <FieldGroup className="gap-6">
        <Controller
          control={form.control}
          name="rating"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <RatingInput name={field.name} value={field.value} invalid={fieldState.invalid} describedBy={fieldState.invalid ? `${id}-rating-error` : undefined} onChange={field.onChange} />
              <FieldError id={`${id}-rating-error`} errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="quote"
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex items-baseline justify-between gap-3">
                <FieldLabel htmlFor={`${id}-quote`}>
                  <span>
                    {FEEDBACK_COPY.quoteLabel}
                    <RequiredMark />
                  </span>
                </FieldLabel>
                <span className="font-mono text-xs text-muted-foreground">{FEEDBACK_COPY.quoteCount(field.value.length, FEEDBACK_LIMITS.maxQuote)}</span>
              </div>
              <Textarea
                {...field}
                id={`${id}-quote`}
                rows={5}
                maxLength={FEEDBACK_LIMITS.maxQuote}
                placeholder={FEEDBACK_COPY.quotePlaceholder}
                required
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.invalid ? `${id}-quote-error` : undefined}
              />
              <FieldError id={`${id}-quote-error`} errors={[fieldState.error]} />
            </Field>
          )}
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <AuthField control={form.control} name="name" label={FEEDBACK_COPY.nameLabel} autoComplete="name" placeholder={FEEDBACK_COPY.namePlaceholder} required />
          <AuthField control={form.control} name="role" label={FEEDBACK_COPY.roleLabel} autoComplete="organization-title" placeholder={FEEDBACK_COPY.rolePlaceholder} required />
        </div>
        <Controller
          control={form.control}
          name="lang"
          render={({ field }) => (
            <Field className="sm:max-w-xs">
              <FieldLabel htmlFor={`${id}-lang`}>{FEEDBACK_COPY.langLabel}</FieldLabel>
              <LanguageSelect id={`${id}-lang`} value={field.value} onValueChange={field.onChange} />
            </Field>
          )}
        />
        <AuthCheckbox control={form.control} name="consent" required>
          {FEEDBACK_COPY.consent}
        </AuthCheckbox>
      </FieldGroup>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" variant="brand" disabled={pending}>
          {pending ? <TbLoader2 data-icon="inline-start" className="animate-spin" /> : <TbSend data-icon="inline-start" />}
          {pending ? FEEDBACK_COPY.sending : status ? FEEDBACK_COPY.update : FEEDBACK_COPY.submit}
        </Button>
        {status ? <RemoveFeedbackButton onRemoved={reset} /> : null}
      </div>
    </form>
  );
}
