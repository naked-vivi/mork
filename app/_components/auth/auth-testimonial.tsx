"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { MorkMark } from "@/app/_components/brand/mork-mark";
import { AUTH_SHOWCASE } from "@/app/_constants/auth-page";
import { EASE_OUT_EXPO } from "@/app/_constants/motion";
import { SITE } from "@/app/_constants/site";

const ENTER = { opacity: 1, filter: "blur(0px)", y: 0 };
const START = { opacity: 0, filter: "blur(10px)", y: 12 };

export function AuthTestimonial() {
  return (
    <figure className="max-w-[460px]">
      <motion.figcaption initial={START} animate={ENTER} transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_EXPO }}>
        <Link
          href="/"
          aria-label={`${SITE.name} home`}
          className="inline-flex items-center gap-4 rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
        >
          <span className="size-10 shrink-0 overflow-hidden rounded-full ring-1 ring-white/15">
            <MorkMark className="size-full" />
          </span>
          <span>
            <span className="block leading-tight font-semibold text-white lowercase">{AUTH_SHOWCASE.name}</span>
            <span className="mt-0.5 block text-xs text-white/60">{AUTH_SHOWCASE.role}</span>
          </span>
        </Link>
      </motion.figcaption>
      <motion.blockquote
        className="mt-7 text-2xl leading-tight font-light tracking-[-0.035em] text-white/90 sm:text-3xl xl:text-[34px]"
        initial={START}
        animate={ENTER}
        transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT_EXPO }}
      >
        &ldquo;{AUTH_SHOWCASE.quote}&rdquo;
      </motion.blockquote>
    </figure>
  );
}
