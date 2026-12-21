"use client";

import { useSyncExternalStore } from "react";

const scroller = (): HTMLElement | null => document.querySelector<HTMLElement>("[data-scroll-wrapper]");

const scrollTop = () => scroller()?.scrollTop ?? window.scrollY;

const subscribe = (onChange: () => void) => {
  const element = scroller();
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  element?.addEventListener("scroll", onChange, { passive: true });
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
    element?.removeEventListener("scroll", onChange);
  };
};

export const useScrollPast = (threshold: number): boolean =>
  useSyncExternalStore(
    subscribe,
    () => scrollTop() > threshold,
    () => false,
  );

export const useScrollbarWidth = (): number =>
  useSyncExternalStore(
    subscribe,
    () => {
      const element = scroller();
      return element ? element.offsetWidth - element.clientWidth : 0;
    },
    () => 0,
  );
