"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { MENU } from "@/app/_constants/landing";
import { MENU_ACTIONS_VARIANTS } from "@/app/_constants/motion";

const ROLLING_COPIES = 3;

export function MenuActions({ onNavigate }: { onNavigate: () => void }) {
  return (
    <motion.div variants={MENU_ACTIONS_VARIANTS} className="col-span-full flex items-center justify-center gap-2 pt-2">
      <Link
        href={MENU.secondary.href}
        onClick={onNavigate}
        className="rounded-[3.5px] bg-background/10 px-6 py-3 text-xl font-medium tracking-tight text-background transition-colors"
      >
        {MENU.secondary.label}
      </Link>
      <Link
        href={MENU.primary.href}
        onClick={onNavigate}
        aria-label={MENU.primary.label}
        className="group relative rounded-[3.5px] bg-brand px-6 py-3 text-xl font-medium tracking-tight text-black transition-all duration-500 hover:rounded-[50px]"
      >
        <span className="relative block h-[1.25em] overflow-hidden [mask-image:linear-gradient(to_bottom,_transparent,_black_25%,_black_75%,_transparent)]">
          <span className="flex flex-col duration-0 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2/3 group-hover:transition-transform group-hover:duration-300">
            {Array.from({ length: ROLLING_COPIES }, (_, index) => (
              <span key={index} aria-hidden={index > 0} className="block leading-[1.25em]">
                {MENU.primary.label}
              </span>
            ))}
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
