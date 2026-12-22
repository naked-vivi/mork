"use client";

import { cn } from "cn";
import { CarouselArrow } from "@/app/_components/marketing/carousel-arrow";
import { CarouselDots } from "@/app/_components/marketing/carousel-dots";
import { TestimonialCard } from "@/app/_components/marketing/testimonial-card";
import { TESTIMONIALS } from "@/app/_constants/landing";
import { useSnapCarousel } from "@/app/_hooks/use-snap-carousel";

const CARD_GAP = 24;

export function TestimonialsCarousel({ testimonials }: { testimonials: readonly TestimonialItem[] }) {
  const { scrollerRef, sync, goTo, index, lastIndex, canGoBack, canGoForward } = useSnapCarousel(CARD_GAP);
  const scrollable = lastIndex > 0;
  return (
    <>
      <ul
        ref={scrollerRef}
        onScroll={sync}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-[1.5rem] no-scrollbar gap-6 overflow-x-auto px-6 md:mx-0 md:scroll-px-0 md:justify-center-safe md:px-0"
      >
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </ul>
      <div aria-hidden={!scrollable} className={cn("mt-8 flex items-center justify-center gap-4", !scrollable && "invisible")}>
        <CarouselArrow direction="left" disabled={!canGoBack} onClick={() => goTo(index - 1)} />
        <CarouselDots count={lastIndex + 1} active={index} label={TESTIMONIALS.dotLabel} onSelect={goTo} />
        <CarouselArrow direction="right" disabled={!canGoForward} onClick={() => goTo(index + 1)} />
      </div>
    </>
  );
}
