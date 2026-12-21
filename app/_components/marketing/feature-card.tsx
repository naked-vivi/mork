"use client";

import { motion } from "motion/react";
import { FeatureArt } from "@/app/_components/marketing/feature-art";
import { EASE_OUT_EXPO } from "@/app/_constants/motion";

export function FeatureCard({ feature, index }: { feature: FeatureItem; index: number }) {
  return (
    <motion.article
      className="group grid grid-cols-1 gap-2 overflow-hidden rounded-2xl bg-muted p-2 transition-colors duration-300 hover:bg-muted/80 md:grid-cols-2"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.1 * index, ease: EASE_OUT_EXPO }}
    >
      <div className="px-4 py-28">
        <span className="mb-4 block w-fit rounded-md bg-foreground/5 px-2 py-1 text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover:bg-foreground/10">
          {feature.number}
        </span>
        <h3 className="mb-4 text-2xl font-medium tracking-tight md:text-3xl">{feature.title}</h3>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
      </div>
      <div className="relative aspect-4/3 w-full self-stretch overflow-hidden rounded-xl md:aspect-auto">
        <FeatureArt kind={feature.art} />
      </div>
    </motion.article>
  );
}
