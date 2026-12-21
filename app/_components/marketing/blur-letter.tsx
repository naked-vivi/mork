"use client";

import { motion } from "motion/react";

const LETTER_DELAY = 0.03;

export function BlurLetter({ char, index }: { char: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.4, delay: LETTER_DELAY * index, ease: "easeOut" }}
      className={`inline-block ${char === " " ? "whitespace-pre" : "whitespace-normal"}`}
    >
      {char}
    </motion.span>
  );
}
