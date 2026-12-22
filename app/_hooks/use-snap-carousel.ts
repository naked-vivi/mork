"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useEffectEvent, useRef, useState } from "react";

const FALLBACK_STRIDE = 400;
const EDGE_TOLERANCE = 1;
const PARTIAL_PAGE = 0.05;

type CarouselMetrics = {
  readonly index: number;
  readonly lastIndex: number;
  readonly offset: number;
  readonly remaining: number;
};

const INITIAL_METRICS: CarouselMetrics = { index: 0, lastIndex: 0, offset: 0, remaining: Number.POSITIVE_INFINITY };

const strideOf = (scroller: HTMLElement, gap: number): number => {
  const first = scroller.firstElementChild;
  return first instanceof HTMLElement ? first.offsetWidth + gap : FALLBACK_STRIDE;
};

const measure = (scroller: HTMLElement, gap: number): CarouselMetrics => {
  const stride = strideOf(scroller, gap);
  const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
  const remaining = maxScroll - scroller.scrollLeft;
  const lastIndex = maxScroll <= EDGE_TOLERANCE ? 0 : Math.ceil(maxScroll / stride - PARTIAL_PAGE);
  const index = remaining <= EDGE_TOLERANCE ? lastIndex : Math.min(lastIndex, Math.round(scroller.scrollLeft / stride));
  return { index, lastIndex, offset: scroller.scrollLeft, remaining };
};

export function useSnapCarousel(gap: number) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const reducedMotion = useReducedMotion();
  const [metrics, setMetrics] = useState<CarouselMetrics>(INITIAL_METRICS);

  const sync = () => {
    const scroller = scrollerRef.current;
    if (scroller) setMetrics(measure(scroller, gap));
  };
  const onResize = useEffectEvent(sync);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const observer = new ResizeObserver(() => onResize());
    observer.observe(scroller);
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const target = Math.max(0, Math.min(metrics.lastIndex, index));
    scroller.scrollTo({ left: target * strideOf(scroller, gap), behavior: reducedMotion ? "auto" : "smooth" });
  };

  return {
    scrollerRef,
    sync,
    goTo,
    index: metrics.index,
    lastIndex: metrics.lastIndex,
    remaining: metrics.remaining,
    canGoBack: metrics.offset > EDGE_TOLERANCE,
    canGoForward: metrics.remaining > EDGE_TOLERANCE,
  } as const;
}
