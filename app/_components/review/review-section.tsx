import { ReviewCard } from "@/app/_components/review/review-card";

type ReviewSectionProps = {
  id: string;
  title: string;
  empty: string;
  items: readonly ReviewItem[];
};

export function ReviewSection({ id, title, empty, items }: ReviewSectionProps) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className="flex items-baseline gap-2 text-base font-medium">
        {title}
        <span className="font-mono text-xs text-muted-foreground">{items.length}</span>
      </h2>
      {items.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <ReviewCard key={item.id} item={item} />
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed px-4 py-6 text-sm text-muted-foreground">{empty}</p>
      )}
    </section>
  );
}
