"use client";

import { TbLoader2 } from "react-icons/tb";
import { useState, useTransition } from "react";
import { LanguageSelect } from "@/app/_components/shared/language-select";
import { Button } from "@/app/_components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/app/_components/ui/field";
import { Switch } from "@/app/_components/ui/switch";
import { saveSettingsAction } from "@/app/_server/actions/settings-actions";
import { notifyError, notifySuccess } from "@/app/_lib/notify";

export function LessonDefaultsForm({ initial }: { initial: UserSettingsInput }) {
  const [values, setValues] = useState<UserSettingsInput>(initial);
  const [isSaving, startSaving] = useTransition();
  const save = () =>
    startSaving(async () => {
      const result = await saveSettingsAction(values);
      if (result.ok) notifySuccess("Lesson defaults saved.");
      else notifyError(result.error.message);
    });
  return (
    <div className="flex flex-col gap-5">
      <Field className="max-w-xs">
        <FieldLabel htmlFor="default-language">Default lesson language</FieldLabel>
        <LanguageSelect id="default-language" value={values.defaultLanguage} onValueChange={(defaultLanguage) => setValues({ ...values, defaultLanguage })} />
        <FieldDescription>New dialogues start in this language. The script font follows it.</FieldDescription>
      </Field>
      <Field orientation="horizontal" className="items-start gap-3">
        <Switch
          id="show-romanization"
          checked={values.showRomanization}
          onCheckedChange={(showRomanization) => setValues({ ...values, showRomanization })}
        />
        <div className="flex flex-col gap-1">
          <FieldLabel htmlFor="show-romanization">Show romanization on lesson pages</FieldLabel>
          <FieldDescription>Students can still hide it on their own screen.</FieldDescription>
        </div>
      </Field>
      <Button type="button" variant="brand" className="self-start" onClick={save} disabled={isSaving}>
        {isSaving ? <TbLoader2 data-icon="inline-start" className="animate-spin" /> : null}
        {isSaving ? "Saving" : "Save defaults"}
      </Button>
    </div>
  );
}
