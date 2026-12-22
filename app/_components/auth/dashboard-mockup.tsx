"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { AUTH_SHOWCASE } from "@/app/_constants/auth-page";
import { EASE_OUT_EXPO } from "@/app/_constants/motion";

const WINDOW_DOTS = ["bg-white/35", "bg-white/25", "bg-white/15"];

export function DashboardMockup() {
  return (
    <div className="absolute top-0 left-8 w-[135%] origin-top-right -rotate-3 overflow-hidden rounded-2xl border border-white/15 bg-black/70 p-2 shadow-[0_30px_90px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:left-12 sm:w-[120%] lg:left-14 lg:w-[125%] xl:left-16">
      <motion.div
        className="overflow-hidden rounded-xl border border-white/10 bg-black"
        initial={{ opacity: 0, filter: "blur(10px)", y: 72 }}
        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        transition={{ duration: 1.1, delay: 0.5, ease: EASE_OUT_EXPO }}
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/40 px-4 py-3 select-none">
          {WINDOW_DOTS.map((tone) => (
            <span key={tone} aria-hidden="true" className={`size-2 rounded-full ${tone}`} />
          ))}
          <span className="ml-4 font-mono text-[9px] tracking-wider text-white/40">{AUTH_SHOWCASE.mockupUrl}</span>
        </div>
        <Image
          src={AUTH_SHOWCASE.mockupImage}
          alt={AUTH_SHOWCASE.mockupAlt}
          width={AUTH_SHOWCASE.mockupWidth}
          height={AUTH_SHOWCASE.mockupHeight}
          priority
          unoptimized
          className="h-auto w-full object-cover object-top opacity-95"
        />
      </motion.div>
    </div>
  );
}
