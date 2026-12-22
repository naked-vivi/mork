import { OG_IMAGE } from "@/app/_constants/og-image";
import { sketchPaths } from "@/app/_lib/og-sketch";

const { width, height } = OG_IMAGE.size;

export function OgSketchShapes() {
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", left: 0, top: 0 }}>
      {sketchPaths(OG_IMAGE.shapes).map((path, index) => (
        <path key={index} d={path.d} stroke={path.stroke} strokeWidth={path.strokeWidth} fill={path.fill} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}
