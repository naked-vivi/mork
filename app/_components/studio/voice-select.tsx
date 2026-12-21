"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";
import { GEMINI_VOICES } from "@/app/_constants/voices";

export function VoiceSelect({ id, value, onValueChange }: { id: string; value: string; onValueChange: (value: string) => void }) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="max-h-72">
        {GEMINI_VOICES.map((voice) => (
          <SelectItem key={voice.name} value={voice.name}>
            {voice.name}
            <span className="text-muted-foreground">{voice.style}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
