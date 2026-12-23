import { TbStar, TbStarFilled } from "react-icons/tb";
import { TESTIMONIALS } from "@/app/_constants/landing";

const STAR_INDEXES = Array.from({ length: TESTIMONIALS.maxRating }, (_, index) => index);

export function RatingStars({ rating }: { rating: number }) {
  return (
    <p role="img" aria-label={`${TESTIMONIALS.ratingPrefix} ${rating} ${TESTIMONIALS.ratingSuffix} ${TESTIMONIALS.maxRating}`} className="mb-5 flex gap-1">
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
