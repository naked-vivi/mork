import { MorkMark } from "@/app/_components/brand/mork-mark";
import { TestimonialFigure } from "@/app/_components/marketing/testimonial-figure";
import { TESTIMONIALS } from "@/app/_constants/landing";

export function TestimonialsEmpty() {
  const { message, name, role } = TESTIMONIALS.empty;
  return (
    <div className="mx-auto max-w-md">
      <TestimonialFigure quote={message} lang="en" rating={null} name={name} role={role} avatar={<MorkMark className="size-full" />} />
    </div>
  );
}
