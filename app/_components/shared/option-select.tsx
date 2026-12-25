"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/_components/ui/select";

type OptionSelectProps = {
  id: string;
  value: string;
  options: readonly { readonly value: string; readonly label: string }[];
  onValueChange: (value: string) => void;
  disabled?: boolean;
};

export function OptionSelect({ id, value, options, onValueChange, disabled }: OptionSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange} disabled={disabled}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
