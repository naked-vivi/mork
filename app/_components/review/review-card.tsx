import { RatingStars } from "@/app/_components/marketing/rating-stars";
import { ReviewActions } from "@/app/_components/review/review-actions";
import { DotSeparated } from "@/app/_components/shared/dot-separated";
import { REVIEW_COPY } from "@/app/_constants/review";
import { formatShortDate } from "@/app/_lib/format";

export function ReviewCard({ item }: { item: ReviewItem }) {
  const edited = item.updatedAt.getTime() - item.createdAt.getTime() > 1_000;
  return (
    <li className="flex flex-col gap-4 rounded-2xl border bg-surface p-4 sm:p-5">
      {item.rating ? <RatingStars rating={item.rating} className="" /> : <p className="text-xs text-muted-foreground">{REVIEW_COPY.noRating}</p>}
      <blockquote lang={item.lang} className="text-base leading-relaxed text-pretty">
        {item.quote}
      </blockquote>
      <DotSeparated
        className="text-xs text-muted-foreground"
        items={[
          <span key="name" className="font-medium text-foreground">
            {item.name}
          </span>,
          item.role,
          ...(item.email ? [item.email] : []),
          `${edited ? REVIEW_COPY.updated : REVIEW_COPY.submitted} ${formatShortDate(item.updatedAt)}`,
        ]}
      />
      <ReviewActions id={item.id} published={Boolean(item.publishedAt)} />
    </li>
  );
}
