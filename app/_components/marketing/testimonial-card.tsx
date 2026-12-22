import { TestimonialFigure } from "@/app/_components/marketing/testimonial-figure";
import { initialsOf } from "@/app/_lib/labels";

export function TestimonialCard({ testimonial }: { testimonial: TestimonialItem }) {
  return (
    <li className="flex w-[calc(100vw-3rem)] flex-none snap-start md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
      <TestimonialFigure
        quote={testimonial.quote}
        lang={testimonial.lang}
        rating={testimonial.rating}
        name={testimonial.name}
        role={testimonial.role}
        avatar={<span className="flex size-full items-center justify-center bg-brand text-sm font-semibold text-black">{initialsOf(testimonial.name)}</span>}
      />
    </li>
  );
}
