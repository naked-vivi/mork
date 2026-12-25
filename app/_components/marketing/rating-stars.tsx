import { TbStar, TbStarFilled } from "react-icons/tb";
import { TESTIMONIALS } from "@/app/_constants/landing";
import { cn } from "@/app/_lib/utils";

const STAR_INDEXES = Array.from({ length: TESTIMONIALS.maxRating }, (_, index) => index);

export function RatingStars({ rating, className = "mb-5" }: { rating: number; className?: string }) {
  return (
    <p role="img" aria-label={`${TESTIMONIALS.ratingPrefix} ${rating} ${TESTIMONIALS.ratingSuffix} ${TESTIMONIALS.maxRating}`} className={cn("flex gap-1", className)}>
      {STAR_INDEXES.map((index) =>
        index < rating ? (
          <TbStarFilled key={index} aria-hidden="true" className="size-3.5 text-foreground" />
        ) : (
          <TbStar key={index} aria-hidden="true" className="size-3.5 text-foreground/25" />
        ),
      )}
    </p>
  );
}
