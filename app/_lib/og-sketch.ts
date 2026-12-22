import rough from "roughjs";
import type { Drawable, Options } from "roughjs/bin/core";
import { OG_IMAGE } from "@/app/_constants/og-image";

const generator = rough.generator();

const optionsOf = (style: OgRoughStyle): Options => ({ ...OG_IMAGE.ink, ...style });

const mutablePoints = (points: readonly OgPoint[]): [number, number][] => points.map(([x, y]) => [x, y]);

const arrowDrawables = (points: readonly OgPoint[], options: Options): Drawable[] => {
  const [tipX, tipY] = points[points.length - 1];
  const [fromX, fromY] = points[points.length - 2];
  const angle = Math.atan2(tipY - fromY, tipX - fromX);
  const { size, spread } = OG_IMAGE.arrowhead;
  const heads = [-spread, spread].map((offset) => generator.line(tipX - size * Math.cos(angle + offset), tipY - size * Math.sin(angle + offset), tipX, tipY, options));
  return [generator.curve(mutablePoints(points), options), ...heads];
};

const drawablesOf = (shape: OgShape): Drawable[] => {
  const options = optionsOf(shape.style);
  if (shape.kind === "rectangle") return [generator.rectangle(shape.x, shape.y, shape.width, shape.height, options)];
  if (shape.kind === "circle") return [generator.circle(shape.x, shape.y, shape.diameter, options)];
  if (shape.kind === "line") return [generator.line(shape.points[0][0], shape.points[0][1], shape.points[1][0], shape.points[1][1], options)];
  if (shape.kind === "polygon") return [generator.polygon(mutablePoints(shape.points), options)];
  if (shape.kind === "curve") return [generator.curve(mutablePoints(shape.points), options)];
  return arrowDrawables(shape.points, options);
};

export const sketchPaths = (shapes: readonly OgShape[]): readonly OgPath[] =>
  shapes
    .flatMap(drawablesOf)
    .flatMap((drawable) => generator.toPaths(drawable))
    .map((path) => ({ d: path.d, stroke: path.stroke, strokeWidth: path.strokeWidth, fill: path.fill ?? "none" }));
