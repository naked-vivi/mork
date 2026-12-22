import { OG_IMAGE } from "@/app/_constants/og-image";

export function OgSketchLabel({ label }: { label: OgLabel }) {
  return (
    <div
      style={{
        position: "absolute",
        left: label.x,
        top: label.y,
        ...(label.width ? { width: label.width, flexWrap: "wrap" as const } : {}),
        display: "flex",
        gap: label.size * 0.3,
        fontSize: label.size,
        lineHeight: label.lineHeight ?? 1.25,
        color: label.color ?? OG_IMAGE.colors.ink,
      }}
    >
      {label.prefix ? <span style={{ color: label.prefixColor }}>{label.prefix}</span> : null}
      <span>{label.text}</span>
    </div>
  );
}
