"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { BlurInHeading } from "@/app/_components/marketing/blur-in-heading";
import { DitherTrail } from "@/app/_components/marketing/dither-trail";
import { PillLink } from "@/app/_components/marketing/pill-link";
import { Reveal } from "@/app/_components/marketing/reveal";
import { RotatingCards } from "@/app/_components/marketing/rotating-cards";
import { HERO, WHEEL_CARDS } from "@/app/_constants/landing";
import { DITHER, HERO_WHEEL } from "@/app/_constants/motion";
import { useIsMobile } from "@/app/_hooks/use-mobile";
import { cn } from "@/app/_lib/utils";

const FADE_STEP = 0.02;
const FADE_EPSILON = 0.001;

export function HeroSection() {
  const isMobile = useIsMobile();
  const textRef = useRef<HTMLDivElement>(null);
  const currentOpacity = useRef(0);
  const [inView, setInView] = useState(false);
  const [mountTrail, setMountTrail] = useState(false);
  const [trailOpacity, setTrailOpacity] = useState(0);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setMountTrail(true);
      },
      { threshold: 0, rootMargin: "-10% 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const target = inView ? 1 : 0;
    let frame = requestAnimationFrame(function step() {
      const difference = target - currentOpacity.current;
      if (Math.abs(difference) > FADE_EPSILON) {
        currentOpacity.current += difference * FADE_STEP;
        setTrailOpacity(currentOpacity.current);
        frame = requestAnimationFrame(step);
        return;
      }
      currentOpacity.current = target;
      setTrailOpacity(target);
      if (target === 0) setMountTrail(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  return (
    <section aria-label="Introduction" className="relative flex min-h-dvh flex-col items-center justify-start overflow-hidden px-6 pt-40 sm:pt-82">
      {!isMobile && mountTrail ? <DitherTrail {...DITHER.hero} opacity={trailOpacity} /> : null}
      <div ref={textRef} className="relative z-10 mx-auto md:text-center">
        <BlurInHeading text={HERO.title} className="mb-8 text-5xl font-medium tracking-tighter md:text-8xl lg:text-8xl" />
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-xl text-2xl leading-12 tracking-tight text-muted-foreground md:text-3xl"
        >
          {HERO.subtitle.map((part, index) => (
            <span key={part.text}>
              {index > 0 ? " " : null}
              {"chip" in part ? (
                <span
                  className={cn(
                    "inline-block bg-foreground/5 py-0.5 leading-10 text-foreground",
                    part.chip === "pill" ? "rounded-full px-4" : "rounded-md px-2",
                  )}
                >
                  {part.text}
                </span>
              ) : (
                part.text
              )}
            </span>
          ))}
        </motion.p>
      </div>
      <div className="relative -mx-6 mt-2 h-100 w-screen overflow-hidden [mask-image:linear-gradient(to_bottom,_black_0%,_black_60%,_transparent_100%)] sm:h-125 md:h-137.5 lg:h-150 xl:h-175">
        <div className="absolute top-25 left-1/2 -translate-x-1/2 sm:top-30 lg:top-35 xl:top-40">
          <div className="origin-top scale-[0.6] lg:scale-[0.7] xl:scale-100">
            <RotatingCards cards={WHEEL_CARDS} {...HERO_WHEEL} />
          </div>
        </div>
      </div>
      <Reveal y={40} duration={0.8} amount={0.5} className="relative z-10 flex flex-col items-center px-6 pb-24 text-center">
        <h2 className="max-w-3xl text-3xl font-medium tracking-tight md:text-5xl lg:text-6xl">
          {HERO.statement[0]} <br />
          {HERO.statement[1]}
        </h2>
        <Reveal y={20} delay={0.2} amount={0.5} className="mt-8 w-full sm:w-auto">
          <PillLink href={HERO.cta.href} label={HERO.cta.label} variant="brand" />
        </Reveal>
      </Reveal>
    </section>
  );
}
