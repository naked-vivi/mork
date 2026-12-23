"use client";

import { TbChevronDown } from "react-icons/tb";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/app/_constants/motion";

type FaqRowProps = {
  item: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
};

export function FaqRow({ item, index, isOpen, onToggle }: FaqRowProps) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;
  return (
    <motion.div
      className="border-b border-foreground/10 last:border-b-0"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: 0.05 * index, ease: EASE_OUT_EXPO }}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full cursor-pointer items-center justify-between rounded-md py-6 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="pr-8 text-lg font-medium text-foreground md:text-xl">{item.question}</span>
          <motion.span className="shrink-0 text-foreground/50" animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}>
            <TbChevronDown aria-hidden="true" className="h-5 w-5" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-base leading-relaxed text-muted-foreground">{item.answer}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
