import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { OgSketchCard } from "@/app/_components/og/og-sketch-card";
import { OG_IMAGE } from "@/app/_constants/og-image";

export const alt = OG_IMAGE.alt;
export const size = OG_IMAGE.size;
export const contentType = "image/png";

const fontPromise = readFile(path.join(process.cwd(), "app/_fonts/Excalifont-Regular.ttf"));

const logoPromise = readFile(path.join(process.cwd(), "app/icon.svg")).then((svg) => `data:image/svg+xml;base64,${svg.toString("base64")}`);

export default async function OpengraphImage() {
  const [font, logoSrc] = await Promise.all([fontPromise, logoPromise]);
  return new ImageResponse(<OgSketchCard logoSrc={logoSrc} />, {
    ...size,
    fonts: [{ name: OG_IMAGE.fontName, data: font, weight: 400, style: "normal" }],
  });
}
