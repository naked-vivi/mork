"use client";

import { useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { CarouselArrow } from "@/app/_components/marketing/carousel-arrow";
import { Reveal } from "@/app/_components/marketing/reveal";
import { CASE_STUDY } from "@/app/_constants/landing";

const CARD_GAP = 24;
const FALLBACK_CARD_WIDTH = 400;
const FADE_DISTANCE = 150;

export function CaseStudyCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(true);
  const [fadeOpacity, setFadeOpacity] = useState(1);

  const syncState = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    setCanGoBack(scroller.scrollLeft > 1);
    setCanGoForward(scroller.scrollLeft < maxScroll - 1);
    setFadeOpacity(Math.min(1, (maxScroll - scroller.scrollLeft) / FADE_DISTANCE));
  };

  const step = (direction: "left" | "right") => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const firstCard = scroller.children[0] as HTMLElement | undefined;
    const stride = (firstCard?.offsetWidth ?? FALLBACK_CARD_WIDTH) + CARD_GAP;
    const current = Math.round(scroller.scrollLeft / stride);
    const next = direction === "left" ? Math.max(0, current - 1) : Math.min(CASE_STUDY.slides.length - 1, current + 1);
    scroller.scrollTo({ left: next * stride, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section id="case-study" aria-labelledby="case-study-title" className="overflow-hidden bg-background py-16 text-foreground md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal y={20} amount={0} className="mb-8 flex flex-col items-start justify-between gap-4 md:mb-16 md:flex-row md:items-center">
          <h2 id="case-study-title" className="text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {CASE_STUDY.title}
          </h2>
          <div className="flex items-center gap-4">
            <CarouselArrow direction="left" disabled={!canGoBack} onClick={() => step("left")} />
            <CarouselArrow direction="right" disabled={!canGoForward} onClick={() => step("right")} />
          </div>
        </Reveal>
        <div className="relative -mx-6 md:mx-0">
          <div
            ref={scrollerRef}
            onScroll={syncState}
            className="flex snap-x snap-mandatory scroll-px-[1.5rem] gap-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {CASE_STUDY.slides.map((slide) => (
              <article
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
              </article>
            ))}
          </div>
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
