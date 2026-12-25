"use client";

import { TbStar, TbStarFilled } from "react-icons/tb";
import { FEEDBACK_COPY, FEEDBACK_LIMITS } from "@/app/_constants/feedback";
import { cn } from "@/app/_lib/utils";

type RatingInputProps = {
  name: string;
  value: number;
  invalid?: boolean;
  describedBy?: string;
  onChange: (rating: number) => void;
};

const STARS = Array.from({ length: FEEDBACK_LIMITS.maxRating }, (_, index) => index + 1);

export function RatingInput({ name, value, invalid = false, describedBy, onChange }: RatingInputProps) {
  return (
    <fieldset aria-invalid={invalid} aria-describedby={describedBy} className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium">{FEEDBACK_COPY.ratingLabel}</legend>
      <div className="flex gap-1">
        {STARS.map((stars) => {
          const Icon = stars <= value ? TbStarFilled : TbStar;
          return (
            <label
              key={stars}
              className={cn(
                "inline-flex size-11 cursor-pointer items-center justify-center rounded-md border border-transparent transition-colors duration-300 ease-in-out hover:bg-muted has-[:focus-visible]:border-brand",
                invalid && "border-destructive",
              )}
            >
              <input type="radio" name={name} value={stars} checked={value === stars} onChange={() => onChange(stars)} className="sr-only" />
              <Icon aria-hidden="true" className={cn("size-6", stars <= value ? "text-foreground" : "text-foreground/30")} />
              <span className="sr-only">{FEEDBACK_COPY.ratingOption(stars)}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
