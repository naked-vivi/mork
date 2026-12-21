import { ARCHITECTURE_COLORS, ARCHITECTURE_TYPE } from "@/app/_constants/architecture";
import { labelAnchorOf, labelBoxOf } from "@/app/_lib/architecture/diagram-geometry";

const LABEL_RADIUS = 6;
const LABEL_BASELINE_SHIFT = 0.34;

type ArchitectureEdgeLabelProps = {
  readonly edge: ArchitectureEdge;
};

export function ArchitectureEdgeLabel({ edge }: ArchitectureEdgeLabelProps) {
  const box = labelBoxOf(edge);
  if (!box || !edge.label) return null;
  const [cx, cy] = labelAnchorOf(edge.points);
  return (
    <g>
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        rx={LABEL_RADIUS}
        fill={ARCHITECTURE_COLORS.canvas}
      />
      <text
        x={cx}
        y={cy + ARCHITECTURE_TYPE.edgeLabel * LABEL_BASELINE_SHIFT}
        fontSize={ARCHITECTURE_TYPE.edgeLabel}
        textAnchor="middle"
        fill={ARCHITECTURE_COLORS.edgeLabel}
      >
        {edge.label}
      </text>
    </g>
  );
}
