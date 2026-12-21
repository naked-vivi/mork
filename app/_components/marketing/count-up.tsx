"use client";

import { motion, useInView, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { COUNT_SPRING } from "@/app/_constants/motion";

export function CountUp({ value, suffix, decimals = 0 }: { value: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reducedMotion = useReducedMotion();
  const spring = useSpring(0, COUNT_SPRING);
  const display = useTransform(spring, (current) => (decimals > 0 ? current.toFixed(decimals) : Math.floor(current).toString()));

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) spring.jump(value);
    else spring.set(value);
  }, [inView, reducedMotion, spring, value]);

  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      <motion.span aria-hidden="true">{display}</motion.span>
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
