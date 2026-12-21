import {
  ARCHITECTURE_COLORS,
  ARCHITECTURE_ROUGH,
  ARCHITECTURE_SPACING,
  ARCHITECTURE_TONES,
  ARCHITECTURE_TYPE,
} from "@/app/_constants/architecture";
import { baselineOf, legendRowTopOf } from "@/app/_lib/architecture/diagram-geometry";
import { ArchitectureEdgePath } from "./architecture-edge-path";
import { roughRoundedRect } from "@/app/_lib/architecture/rough-shapes";
import { RoughPaths } from "./rough-paths";

const SWATCH_RADIUS = 4;

type ArchitectureLegendKeyProps = {
  readonly legend: ArchitectureLegend;
};

export function ArchitectureLegendKey({ legend }: ArchitectureLegendKeyProps) {
  const { legendSwatch, legendGap, legendArrow } = ARCHITECTURE_SPACING;
  const labelX = legend.x + legendSwatch + legendGap;
  const arrowTop = legendRowTopOf(legend, legend.items.length);
  const arrowMid = arrowTop + legendSwatch / 2;
  return (
    <g>
      <text
        x={legend.x}
        y={baselineOf(legend.y, ARCHITECTURE_TYPE.legendTitle)}
        fontSize={ARCHITECTURE_TYPE.legendTitle}
        fill={ARCHITECTURE_COLORS.text}
      >
        {legend.title}
      </text>
      {legend.items.map((item, index) => {
        const top = legendRowTopOf(legend, index);
        const tone = ARCHITECTURE_TONES[item.tone];
        const swatch = roughRoundedRect(
          `legend-${item.tone}`,
          { x: legend.x, y: top, width: legendSwatch, height: legendSwatch },
          SWATCH_RADIUS,
          { stroke: tone.stroke, strokeWidth: ARCHITECTURE_ROUGH.nodeStroke, fill: tone.fill, fillStyle: "solid" },
        );
        return (
          <g key={item.tone}>
            <RoughPaths paths={swatch} />
            <text
              x={labelX}
              y={baselineOf(top, ARCHITECTURE_TYPE.legendItem)}
              fontSize={ARCHITECTURE_TYPE.legendItem}
              fill={ARCHITECTURE_COLORS.muted}
            >
              {item.label}
            </text>
          </g>
        );
      })}
      <ArchitectureEdgePath
        edge={{
          id: "legend-arrow",
          from: "legend",
          to: "legend",
          points: [
            [legend.x, arrowMid],
            [legend.x + legendArrow, arrowMid],
          ],
        }}
      />
      <text
        x={legend.x + legendArrow + legendGap}
        y={baselineOf(arrowTop, ARCHITECTURE_TYPE.legendItem)}
        fontSize={ARCHITECTURE_TYPE.legendItem}
        fill={ARCHITECTURE_COLORS.muted}
      >
        {legend.arrowLabel}
      </text>
    </g>
  );
}
