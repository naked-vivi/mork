"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useMemo, useRef } from "react";
import { CardArt } from "@/app/_components/marketing/card-art";
import { WHEEL_SPRING } from "@/app/_constants/motion";
import { useHasMounted } from "@/app/_hooks/use-has-mounted";
import { wheelSlots } from "@/app/_lib/wheel";

const MAX_FRAME_SECONDS = 0.1;
const CARD_STAGGER = 0.05;

type RotatingCardsProps = {
  cards: readonly WheelCard[];
  radius: number;
  cardWidth: number;
  cardHeight: number;
  secondsPerTurn: number;
  initialRotation: number;
  trackLineOffset: number;
};

export function RotatingCards({ cards, radius, cardWidth, cardHeight, secondsPerTurn, initialRotation, trackLineOffset }: RotatingCardsProps) {
  const mounted = useHasMounted();
  const reducedMotion = useReducedMotion();
  const hovered = useRef(false);
  const rotation = useMotionValue(initialRotation);
  const smoothRotation = useSpring(rotation, WHEEL_SPRING);
  const slots = useMemo(() => wheelSlots(cards.length, radius, initialRotation), [cards.length, radius, initialRotation]);
  const width = 2 * radius + cardWidth;
  const height = 2 * radius + cardHeight;

  useEffect(() => {
    let frame = 0;
    let last: number | null = null;
    const tick = (now: number) => {
      if (last !== null && !hovered.current && !reducedMotion) {
        const elapsed = Math.min((now - last) / 1000, MAX_FRAME_SECONDS);
        rotation.set(rotation.get() + (360 / secondsPerTurn) * elapsed);
      }
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [rotation, secondsPerTurn, reducedMotion]);

  return (
    <div className="relative flex shrink-0 items-center justify-center" style={{ width, height }}>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0" width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        <circle cx={width / 2} cy={height / 2} r={radius + trackLineOffset} fill="none" className="stroke-foreground/10" strokeWidth="1" />
      </svg>
      <motion.ul aria-label="What Mork does" className="relative h-full w-full will-change-transform" style={{ rotate: smoothRotation }}>
        {mounted
          ? cards.map((card, index) => {
              const slot = slots[index];
              return slot ? (
                <motion.li
                  key={card.label}
                  className="absolute top-[50%] left-[50%] cursor-pointer overflow-hidden rounded-md border border-foreground/10 bg-background text-foreground shadow-lg will-change-transform"
                  style={{
                    width: cardWidth,
                    height: cardHeight,
                    x: slot.x,
                    y: slot.y,
                    marginLeft: -cardWidth / 2,
                    marginTop: -cardHeight / 2,
                    rotate: slot.angle + 90,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: CARD_STAGGER * index, ease: "easeOut" }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  onMouseEnter={() => {
                    hovered.current = true;
                  }}
                  onMouseLeave={() => {
                    hovered.current = false;
                  }}
                >
                  <div className="flex h-full flex-col p-2">
                    <div className="relative flex-1 overflow-hidden rounded-t-sm rounded-b-full">
                      <CardArt art={card.art} />
                    </div>
                    <div className="px-1 pt-3 text-center">
                      <span className="text-sm font-medium">{card.label}</span>
                    </div>
                  </div>
                </motion.li>
              ) : null;
            })
          : null}
      </motion.ul>
    </div>
  );
}
