"use client";

import { CarouselArrow } from "@/app/_components/marketing/carousel-arrow";
import { Reveal } from "@/app/_components/marketing/reveal";
import { CASE_STUDY } from "@/app/_constants/landing";
import { useSnapCarousel } from "@/app/_hooks/use-snap-carousel";

const CARD_GAP = 24;
const FADE_DISTANCE = 150;

export function CaseStudyCarousel() {
  const { scrollerRef, sync, goTo, index, remaining, canGoBack, canGoForward } = useSnapCarousel(CARD_GAP);
  const fadeOpacity = Math.min(1, remaining / FADE_DISTANCE);

  return (
    <section id="case-study" aria-labelledby="case-study-title" className="overflow-hidden bg-background py-16 text-foreground md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal y={20} amount={0} className="mb-8 flex flex-col items-start justify-between gap-4 md:mb-16 md:flex-row md:items-center">
          <h2 id="case-study-title" className="text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {CASE_STUDY.title}
          </h2>
          <div className="flex items-center gap-4">
            <CarouselArrow direction="left" disabled={!canGoBack} onClick={() => goTo(index - 1)} />
            <CarouselArrow direction="right" disabled={!canGoForward} onClick={() => goTo(index + 1)} />
          </div>
        </Reveal>
        <div className="relative -mx-6 md:mx-0">
          <ul
            ref={scrollerRef}
            onScroll={sync}
            className="flex snap-x snap-mandatory scroll-px-[1.5rem] no-scrollbar gap-6 overflow-x-auto px-6 pb-4 md:px-0"
          >
            {CASE_STUDY.slides.map((slide) => (
              <li
                key={slide.title}
                className="flex h-112.5 w-[calc(100vw-3rem)] flex-none snap-start flex-col justify-between rounded-2xl bg-muted p-8 md:w-100 md:p-10"
              >
                <h3 className="text-3xl leading-[1.1] font-medium tracking-tight md:text-4xl">{slide.title}</h3>
                <div>
                  <p className="mb-6 text-lg leading-relaxed text-muted-foreground">{slide.description}</p>
                  <div>
                    <p className="font-medium text-foreground">{slide.label}</p>
                    <p className="text-sm text-muted-foreground">{slide.detail}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-32 transition-opacity duration-300 [background:linear-gradient(to_right,_transparent,_var(--background))] md:block"
            style={{ opacity: fadeOpacity }}
          />
        </div>
      </div>
    </section>
  );
}
