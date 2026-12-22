import { readFileSync, writeFileSync } from "node:fs";
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";

const INPUT = "docs/mork-architecture.excalidraw";
const OUTPUT = "docs/mork-architecture.svg";
const FONT_FILE = "app/_fonts/Excalifont-Regular.woff2";
const FONT_FAMILY = "Excalifont";
const PADDING = 24;
const ADAPTIVE_RADIUS = 32;
const ADAPTIVE_CUTOFF = ADAPTIVE_RADIUS / 0.25;
const ARROWHEAD_SIZE = 25;
const ARROWHEAD_ANGLE = (20 * Math.PI) / 180;
const FONT_ASCENDER = 0.886;
const FONT_DESCENDER = -0.374;
const LABEL_PADDING = 4;

type Point = readonly [number, number];

type SceneElement = {
  readonly id: string;
  readonly type: "rectangle" | "arrow" | "text" | "image";
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly seed: number;
  readonly strokeColor: string;
  readonly backgroundColor: string;
  readonly fillStyle: string;
  readonly strokeWidth: number;
  readonly strokeStyle: "solid" | "dashed" | "dotted";
  readonly roughness: number;
  readonly opacity: number;
  readonly isDeleted: boolean;
  readonly roundness: { readonly type: number } | null;
  readonly points?: readonly Point[];
  readonly startArrowhead?: string | null;
  readonly endArrowhead?: string | null;
  readonly text?: string;
  readonly fontSize?: number;
  readonly lineHeight?: number;
  readonly textAlign?: "left" | "center" | "right";
  readonly fileId?: string;
  readonly containerId?: string | null;
};

type Scene = {
  readonly elements: readonly SceneElement[];
  readonly appState: { readonly viewBackgroundColor: string };
  readonly files: Readonly<Record<string, { readonly dataURL: string }>>;
};

const generator = rough.generator();

const escapeXml = (value: string): string => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const dashArrayOf = (element: SceneElement): string | null =>
  element.strokeStyle === "dashed" ? `8 ${8 + element.strokeWidth}` : element.strokeStyle === "dotted" ? `1.5 ${6 + element.strokeWidth}` : null;

const roughOptionsOf = (element: SceneElement): Options => ({
  seed: element.seed,
  stroke: element.strokeColor,
  strokeWidth: element.strokeStyle === "solid" ? element.strokeWidth : element.strokeWidth + 0.5,
  roughness: element.roughness,
  fill: element.backgroundColor === "transparent" ? undefined : element.backgroundColor,
  fillStyle: element.fillStyle,
  fillWeight: element.strokeWidth / 2,
  hachureGap: element.strokeWidth * 4,
  disableMultiStroke: element.strokeStyle !== "solid",
  preserveVertices: true,
});

const cornerRadiusOf = (element: SceneElement): number => {
  if (!element.roundness) return 0;
  const side = Math.min(element.width, element.height);
  return side <= ADAPTIVE_CUTOFF ? side * 0.25 : ADAPTIVE_RADIUS;
};

const pathsToSvg = (drawables: readonly ReturnType<typeof generator.path>[], element: SceneElement, dx: number, dy: number): string => {
  const dash = dashArrayOf(element);
  return drawables
    .flatMap((drawable) => generator.toPaths(drawable))
    .map((path) => {
      const dashAttr = dash && path.stroke !== "none" && path.fill === "none" ? ` stroke-dasharray="${dash}"` : "";
      return `<path d="${path.d}" stroke="${path.stroke}" stroke-width="${path.strokeWidth}" fill="${path.fill ?? "none"}" stroke-linecap="round"${dashAttr}/>`;
    })
    .map((markup) => `<g transform="translate(${dx} ${dy})" opacity="${element.opacity / 100}">${markup}</g>`)
    .join("");
};

const rectangleSvg = (element: SceneElement, dx: number, dy: number): string => {
  const { width: w, height: h } = element;
  const r = cornerRadiusOf(element);
  const d = r
    ? `M ${r} 0 L ${w - r} 0 Q ${w} 0, ${w} ${r} L ${w} ${h - r} Q ${w} ${h}, ${w - r} ${h} L ${r} ${h} Q 0 ${h}, 0 ${h - r} L 0 ${r} Q 0 0, ${r} 0`
    : `M 0 0 L ${w} 0 L ${w} ${h} L 0 ${h} Z`;
  return pathsToSvg([generator.path(d, roughOptionsOf(element))], element, element.x + dx, element.y + dy);
};

const arrowheadLines = (tip: Point, from: Point, options: Options): ReturnType<typeof generator.line>[] => {
  const [tx, ty] = tip;
  const [fx, fy] = from;
  const length = Math.hypot(tx - fx, ty - fy);
  const size = Math.min(ARROWHEAD_SIZE, length * 0.5);
  const angle = Math.atan2(ty - fy, tx - fx);
  return [-ARROWHEAD_ANGLE, ARROWHEAD_ANGLE].map((offset) =>
    generator.line(tx - size * Math.cos(angle + offset), ty - size * Math.sin(angle + offset), tx, ty, options),
  );
};

const arrowSvg = (element: SceneElement, dx: number, dy: number): string => {
  const points = element.points ?? [];
  const options = roughOptionsOf({ ...element, backgroundColor: "transparent" });
  const last = points.length - 1;
  const heads = [
    ...(element.endArrowhead && last > 0 ? arrowheadLines(points[last], points[last - 1], options) : []),
    ...(element.startArrowhead && last > 0 ? arrowheadLines(points[0], points[1], options) : []),
  ];
  const shaft = generator.linearPath(points.map(([px, py]) => [px, py]), options);
  return pathsToSvg([shaft, ...heads], element, element.x + dx, element.y + dy);
};

const labelBackdrop = (element: SceneElement, background: string, dx: number, dy: number): string =>
  element.containerId
    ? `<rect x="${element.x + dx - LABEL_PADDING}" y="${element.y + dy}" width="${element.width + LABEL_PADDING * 2}" height="${element.height}" fill="${background}"/>`
    : "";

const textSvg = (element: SceneElement, dx: number, dy: number): string => {
  const fontSize = element.fontSize ?? 20;
  const lineHeightPx = fontSize * (element.lineHeight ?? 1.25);
  const baseline = FONT_ASCENDER * fontSize + (lineHeightPx - (FONT_ASCENDER - FONT_DESCENDER) * fontSize) / 2;
  const align = element.textAlign ?? "left";
  const anchor = align === "center" ? "middle" : align === "right" ? "end" : "start";
  const x = element.x + dx + (align === "center" ? element.width / 2 : align === "right" ? element.width : 0);
  return (element.text ?? "")
    .split("\n")
    .map(
      (line, index) =>
        `<text x="${x}" y="${element.y + dy + index * lineHeightPx + baseline}" font-family="${FONT_FAMILY}" font-size="${fontSize}" fill="${element.strokeColor}" text-anchor="${anchor}" opacity="${element.opacity / 100}">${escapeXml(line)}</text>`,
    )
    .join("");
};

const imageSvg = (element: SceneElement, scene: Scene, dx: number, dy: number): string => {
  const file = element.fileId ? scene.files[element.fileId] : undefined;
  return file
    ? `<image href="${file.dataURL}" x="${element.x + dx}" y="${element.y + dy}" width="${element.width}" height="${element.height}" opacity="${element.opacity / 100}"/>`
    : "";
};

const boundsOf = (elements: readonly SceneElement[]) => {
  const xs = elements.flatMap((element) => [element.x, element.x + element.width]);
  const ys = elements.flatMap((element) => [element.y, element.y + element.height]);
  return { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) };
};

const scene = JSON.parse(readFileSync(INPUT, "utf8")) as Scene;
const visible = scene.elements.filter((element) => !element.isDeleted);
const { minX, minY, maxX, maxY } = boundsOf(visible);
const dx = PADDING - minX;
const dy = PADDING - minY;
const width = Math.ceil(maxX - minX + PADDING * 2);
const height = Math.ceil(maxY - minY + PADDING * 2);
const font = readFileSync(FONT_FILE).toString("base64");

const isArrowLabel = (element: SceneElement): boolean => Boolean(element.containerId);
const paintOrder = [...visible.filter((element) => !isArrowLabel(element)), ...visible.filter(isArrowLabel)];

const body = paintOrder
  .map((element) => {
    if (element.type === "rectangle") return rectangleSvg(element, dx, dy);
    if (element.type === "arrow") return arrowSvg(element, dx, dy);
    if (element.type === "text") return labelBackdrop(element, scene.appState.viewBackgroundColor, dx, dy) + textSvg(element, dx, dy);
    return imageSvg(element, scene, dx, dy);
  })
  .join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
<defs><style>@font-face{font-family:"${FONT_FAMILY}";src:url(data:font/woff2;base64,${font}) format("woff2");}</style></defs>
<rect width="${width}" height="${height}" fill="${scene.appState.viewBackgroundColor}"/>
${body}
</svg>
`;

writeFileSync(OUTPUT, svg);
console.log(`Wrote ${OUTPUT} (${visible.length} elements, ${width}x${height}, ${Math.round(svg.length / 1024)} KiB)`);
