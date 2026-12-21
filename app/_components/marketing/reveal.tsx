"use client";

import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/app/_constants/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  x?: number;
  y?: number;
  delay?: number;
  duration?: number;
  amount?: number;
  id?: string;
};

export function Reveal({ children, className, x = 0, y = 30, delay = 0, duration = 0.6, amount = 0.3, id }: RevealProps) {
  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
