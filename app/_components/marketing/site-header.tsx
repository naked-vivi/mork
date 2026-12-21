"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MenuActions } from "@/app/_components/marketing/menu-actions";
import { MenuContactCard } from "@/app/_components/marketing/menu-contact-card";
import { MenuLinkCard } from "@/app/_components/marketing/menu-link-card";
import { MenuToggleIcon } from "@/app/_components/marketing/menu-toggle-icon";
import { MENU } from "@/app/_constants/landing";
import { EASE_IN_OUT, EASE_OUT_EXPO, NAV_SCROLL_THRESHOLD, NAV_SPRING, NAV_WIDTH } from "@/app/_constants/motion";
import { SITE } from "@/app/_constants/site";
import { useMediaQuery } from "@/app/_hooks/use-media-query";
import { useScrollbarWidth, useScrollPast } from "@/app/_hooks/use-scroll-past";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrollPast(NAV_SCROLL_THRESHOLD);
  const scrollbarWidth = useScrollbarWidth();
  const isWide = useMediaQuery("(min-width: 700px)", true);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            onClick={close}
          />
        ) : null}
      </AnimatePresence>
      <motion.header
        className="fixed top-0 left-0 z-50 flex w-full justify-center px-4 pt-4"
        style={{ paddingRight: `calc(1rem + ${scrollbarWidth}px)` }}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT_EXPO }}
      >
        <motion.nav
          aria-label="Main"
          className="flex max-w-6xl flex-col overflow-hidden rounded-md border border-neutral-200/10 bg-foreground shadow-2xl/20"
          initial={false}
          animate={{ width: isOpen ? NAV_WIDTH.open : scrolled ? NAV_WIDTH.scrolled : NAV_WIDTH.idle }}
          transition={{ ...NAV_SPRING, delay: isOpen ? 0 : 0.15 }}
        >
          <div className="flex w-full items-center justify-between py-2 pr-2 pl-4">
            <Link href="/" onClick={close} aria-label={`${SITE.name} home`}>
              <span className="text-4xl font-extrabold -tracking-widest text-background">{SITE.name}</span>
            </Link>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls="site-menu"
              onClick={() => setIsOpen((open) => !open)}
              className="flex h-full cursor-pointer items-center gap-2 rounded-[3.5px] px-2 text-background/80 transition-colors hover:bg-white/10 hover:text-background"
            >
              <MenuToggleIcon isOpen={isOpen} />
              <span className="text-xl font-medium tracking-tight">Menu</span>
            </button>
          </div>
          <AnimatePresence>
            {isOpen ? (
              <motion.div
                id="site-menu"
                className="max-h-[calc(100vh_-_6rem)] overflow-hidden"
                initial={{ height: 0 }}
                animate={{ height: "auto", transition: { duration: 0.5, ease: EASE_IN_OUT, delay: isWide ? 0.2 : 0 } }}
                exit={{ height: 0, transition: { duration: 0.4, ease: EASE_IN_OUT } }}
              >
                <div data-lenis-prevent className="max-h-[calc(100vh-6rem)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <motion.div
                    className="grid grid-cols-1 gap-6 p-6 min-[1080px]:grid-cols-3"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={{
                      hidden: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
                      visible: { transition: { staggerChildren: 0.1, delayChildren: isWide ? 0.7 : 0.2 } },
                    }}
                  >
                    {MENU.groups.map((group) => (
                      <MenuLinkCard key={group.id} group={group} onNavigate={close} />
                    ))}
                    <MenuContactCard title={MENU.contact.title} label={MENU.contact.label} href={MENU.contact.href} />
                    <MenuActions onNavigate={close} />
                  </motion.div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.nav>
      </motion.header>
    </>
  );
}
