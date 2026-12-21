"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { LESSON_LANGUAGES } from "@/app/_constants/languages";

type LanguageSelectProps = {
  id: string;
  value: string;
  onValueChange: (value: string) => void;
  name?: string;
};

export function LanguageSelect({ id, value, onValueChange, name }: LanguageSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange} name={name}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {LESSON_LANGUAGES.map((language) => (
          <SelectItem key={language.code} value={language.code}>
            {language.label}
            <span className="font-script text-muted-foreground">{language.nativeLabel}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
