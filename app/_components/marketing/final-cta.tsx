"use client";

import { DitherTrail } from "@/app/_components/marketing/dither-trail";
import { PillLink } from "@/app/_components/marketing/pill-link";
import { Reveal } from "@/app/_components/marketing/reveal";
import { FINAL_CTA } from "@/app/_constants/landing";
import { DITHER } from "@/app/_constants/motion";
import { useIsMobile } from "@/app/_hooks/use-mobile";

export function FinalCta() {
  const isMobile = useIsMobile();
  return (
    <section aria-labelledby="final-cta-title" className="px-6 py-24 md:py-36">
      <Reveal
        y={40}
        duration={0.8}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-brand px-6 py-12 text-center text-black md:rounded-4xl md:px-12 md:py-24"
      >
        {isMobile ? null : <DitherTrail {...DITHER.cta} position="absolute" />}
        <div className="relative z-10">
          <Reveal y={20} amount={0} delay={0.1}>
            <h2 id="final-cta-title" className="mx-auto mb-6 max-w-2xl text-3xl font-medium tracking-tight text-balance md:text-4xl lg:text-5xl">
              {FINAL_CTA.title}
            </h2>
          </Reveal>
          <Reveal y={20} amount={0} delay={0.2}>
            <p className="mx-auto mb-10 max-w-md text-lg text-black/70">{FINAL_CTA.description}</p>
          </Reveal>
          <Reveal y={20} amount={0} delay={0.3}>
            <PillLink href={FINAL_CTA.cta.href} label={FINAL_CTA.cta.label} variant="white" />
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
