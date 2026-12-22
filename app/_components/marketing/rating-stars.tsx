import { cn } from "cn";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/app/_constants/landing";

const STAR_INDEXES = Array.from({ length: TESTIMONIALS.maxRating }, (_, index) => index);

export function RatingStars({ rating }: { rating: number }) {
  return (
    <p role="img" aria-label={`${TESTIMONIALS.ratingPrefix} ${rating} ${TESTIMONIALS.ratingSuffix} ${TESTIMONIALS.maxRating}`} className="mb-5 flex gap-1">
      {STAR_INDEXES.map((index) => (
        <Star key={index} aria-hidden="true" className={cn("size-3.5", index < rating ? "fill-current text-foreground" : "text-foreground/25")} />
      ))}
    </p>
  );
}
