import rough from "roughjs";
import type { Options, PathInfo } from "roughjs/bin/core";
import { ARCHITECTURE_ROUGH } from "@/app/_constants/architecture";
import { roundedRectPath, seedFrom } from "@/app/_lib/architecture/diagram-geometry";

const generator = rough.generator();

const baseOptions = (seedKey: string, overrides: Options): Options => ({
  roughness: ARCHITECTURE_ROUGH.roughness,
  bowing: ARCHITECTURE_ROUGH.bowing,
  seed: seedFrom(seedKey),
  preserveVertices: true,
  ...overrides,
});

export const roughRoundedRect = (
  seedKey: string,
  box: ArchitectureBox,
  radius: number,
  options: Options,
): readonly PathInfo[] => generator.toPaths(generator.path(roundedRectPath(box, radius), baseOptions(seedKey, options)));

export const roughPolyline = (
  seedKey: string,
  points: readonly ArchitecturePoint[],
  options: Options,
): readonly PathInfo[] =>
  generator.toPaths(
    generator.linearPath(
      points.map(([x, y]) => [x, y]),
      baseOptions(seedKey, options),
    ),
  );
