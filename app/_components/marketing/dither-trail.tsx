"use client";

import { useMemo, useRef } from "react";
import { useDitherTrail } from "@/app/_hooks/use-dither-trail";
import { cn } from "@/app/_lib/utils";

type DitherTrailProps = Partial<DitherTrailOptions> & {
  color: string;
  position?: "fixed" | "absolute";
  className?: string;
};

export function DitherTrail({
  color,
  ditherSize = 3,
  radius = 0.075,
  exponent = 3,
  decay = 0.005,
  intensity = 0.5,
  opacity = 1,
  position = "fixed",
  className,
}: DitherTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const options = useMemo(
    () => ({ color, ditherSize, radius, exponent, decay, intensity, opacity }),
    [color, ditherSize, radius, exponent, decay, intensity, opacity],
  );
  useDitherTrail(containerRef, options);
  return <div ref={containerRef} aria-hidden="true" className={cn(position, "pointer-events-none inset-0 z-0 h-full w-full", className)} />;
}
