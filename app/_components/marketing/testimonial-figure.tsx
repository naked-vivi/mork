import { RatingStars } from "@/app/_components/marketing/rating-stars";

type TestimonialFigureProps = {
  quote: string;
  lang: string;
  rating: number | null;
  name: string;
  role: string;
  avatar: React.ReactNode;
};

export function TestimonialFigure({ quote, lang, rating, name, role, avatar }: TestimonialFigureProps) {
  return (
    <figure className="flex min-h-72 w-full flex-col justify-between gap-10 rounded-2xl bg-muted p-8">
      <div>
        {rating ? <RatingStars rating={rating} /> : null}
        <blockquote lang={lang} className="text-lg leading-relaxed text-foreground">
          <p>{quote}</p>
        </blockquote>
      </div>
      <figcaption className="flex items-center gap-3">
        <span aria-hidden="true" className="flex size-11 shrink-0 overflow-hidden rounded-md">
          {avatar}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-medium text-foreground">{name}</span>
          <span className="block truncate text-sm text-muted-foreground">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
