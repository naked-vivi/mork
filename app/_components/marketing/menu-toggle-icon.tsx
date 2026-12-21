"use client";

import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/app/_constants/motion";

const BAR = "block h-0.5 w-full origin-center rounded-full bg-current";
const TRANSITION = { duration: 0.4, ease: EASE_OUT_EXPO };

export function MenuToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span aria-hidden="true" className="relative flex h-2.5 w-7 flex-col justify-between">
      <motion.span className={BAR} animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} transition={TRANSITION} />
      <motion.span className={BAR} animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} transition={TRANSITION} />
    </span>
  );
}
