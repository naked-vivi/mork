"use client";

import { FlutedGlass } from "@paper-design/shaders-react";
import { FLUTED_GLASS } from "@/app/_constants/auth-page";

export function FlutedBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <FlutedGlass {...FLUTED_GLASS} width="100%" height="100%" className="h-full w-full bg-transparent" />
    </div>
  );
}
