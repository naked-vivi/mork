"use client";

import { TbArrowUpRight } from "react-icons/tb";
import { motion } from "motion/react";
import Link from "next/link";
import { MENU_CARD_VARIANTS } from "@/app/_constants/motion";

export function MenuLinkCard({ group, onNavigate }: { group: MenuGroup; onNavigate: () => void }) {
  return (
    <motion.div variants={MENU_CARD_VARIANTS} className="min-h-50 rounded-2xl bg-menu-card p-6 min-[1080px]:min-h-80">
      <span className="text-xs font-medium tracking-widest text-background/50 uppercase">{group.title}</span>
      <ul className="mt-6">
        {group.links.map((link, index) => (
          <li key={link.label}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className="group flex items-center justify-between py-4 text-xl font-semibold text-background transition-all duration-300 hover:text-background/70 md:text-2xl"
            >
              <span className="flex items-center gap-3 transition-transform duration-300 group-hover:translate-x-1">
                {link.label}
                {link.badge ? <span className="rounded bg-brand px-2 py-0.5 text-xs font-medium text-black uppercase">{link.badge}</span> : null}
              </span>
              <TbArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 opacity-50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              />
            </Link>
            {index < group.links.length - 1 ? <div className="h-px bg-background/10" /> : null}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
