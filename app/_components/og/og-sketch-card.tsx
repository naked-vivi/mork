import { OgSketchLabel } from "@/app/_components/og/og-sketch-label";
import { OgSketchShapes } from "@/app/_components/og/og-sketch-shapes";
import { OG_IMAGE } from "@/app/_constants/og-image";

const { colors, brand } = OG_IMAGE;

export function OgSketchCard({ logoSrc }: { logoSrc: string }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: colors.background,
        backgroundImage: `radial-gradient(circle, ${colors.dots} ${OG_IMAGE.dotRadius}px, transparent ${OG_IMAGE.dotRadius}px)`,
        backgroundSize: `${OG_IMAGE.dotSpacing}px ${OG_IMAGE.dotSpacing}px`,
        color: colors.ink,
        fontFamily: OG_IMAGE.fontName,
      }}
    >
      <OgSketchShapes />
      <div style={{ position: "absolute", left: brand.x, top: brand.y, display: "flex", alignItems: "center", gap: brand.gap, fontSize: brand.fontSize }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={brand.logoSize} height={brand.logoSize} alt="" />
        <span>{brand.wordmark}</span>
      </div>
      {OG_IMAGE.labels.map((label) => (
        <OgSketchLabel key={`${label.x}-${label.y}`} label={label} />
      ))}
    </div>
  );
}
