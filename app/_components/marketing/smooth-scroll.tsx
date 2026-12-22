"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { SMOOTH_SCROLL } from "@/app/_constants/motion";

const easeOutExpo = (t: number) => Math.min(1, 1.001 - 2 ** (-10 * t));

const hashTarget = (anchor: HTMLAnchorElement): HTMLElement | null => {
  const url = new URL(anchor.href, window.location.href);
  if (url.pathname !== window.location.pathname || !url.hash || url.hash === "#") return null;
  return document.querySelector<HTMLElement>(url.hash);
};

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      wrapper,
      content,
      duration: SMOOTH_SCROLL.duration,
      easing: easeOutExpo,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: SMOOTH_SCROLL.wheelMultiplier,
      touchMultiplier: SMOOTH_SCROLL.touchMultiplier,
    });
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
      const target = anchor ? hashTarget(anchor) : null;
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: SMOOTH_SCROLL.anchorOffset });
    };
    let frame = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={wrapperRef} data-scroll-wrapper className="no-scrollbar h-screen overflow-x-hidden overflow-y-auto">
      <div ref={contentRef} className="relative">
        {children}
      </div>
    </div>
  );
}
