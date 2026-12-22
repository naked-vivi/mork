import { Reveal } from "@/app/_components/marketing/reveal";
import { TestimonialsCarousel } from "@/app/_components/marketing/testimonials-carousel";
import { TestimonialsEmpty } from "@/app/_components/marketing/testimonials-empty";
import { TESTIMONIALS } from "@/app/_constants/landing";
import { TESTIMONIAL_PREVIEW } from "@/app/_constants/testimonial-preview";
import { listPublishedTestimonials } from "@/app/_server/testimonials";

export async function TestimonialsSection() {
  const published = await listPublishedTestimonials();
  const testimonials = published.length === 0 && process.env.NODE_ENV === "development" ? TESTIMONIAL_PREVIEW : published;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="overflow-hidden bg-background px-6 py-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal y={20} amount={0.5} className="mb-8 text-center md:mb-16">
          <h2 id="testimonials-title" className="mb-4 text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">
            {TESTIMONIALS.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{TESTIMONIALS.description}</p>
        </Reveal>
        <Reveal y={30} amount={0.2}>
          {testimonials.length === 0 ? <TestimonialsEmpty /> : <TestimonialsCarousel testimonials={testimonials} />}
        </Reveal>
      </div>
    </section>
  );
}
