"use client";

import { motion } from "motion/react";
import { GithubMark } from "@/app/_components/brand/github-mark";
import { MENU_CARD_VARIANTS } from "@/app/_constants/motion";

export function MenuContactCard({ title, label, href }: { title: string; label: string; href: string }) {
  return (
    <motion.div variants={MENU_CARD_VARIANTS} className="min-h-50 rounded-2xl bg-menu-card p-6 min-[1080px]:min-h-80">
      <span className="text-xs font-medium tracking-widest text-background/50 uppercase">{title}</span>
      <div className="mt-6 flex h-[calc(100%-2rem)] flex-col justify-between pb-4">
        <a href={href} target="_blank" rel="noreferrer" className="text-xl font-semibold text-background transition-colors hover:text-background/70 md:text-2xl">
          {label}
        </a>
        <div className="mt-auto flex items-center gap-4 pt-8">
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label="Mork on GitHub"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-background/10 text-background transition-all duration-300 hover:scale-110 hover:bg-background/20"
          >
            <GithubMark className="h-5 w-5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
