import { ARCHITECTURE_COLORS, ARCHITECTURE_ROUGH } from "@/app/_constants/architecture";
import { arrowheadsOf } from "@/app/_lib/architecture/diagram-geometry";
import { roughPolyline } from "@/app/_lib/architecture/rough-shapes";
import { RoughPaths } from "./rough-paths";

type ArchitectureEdgePathProps = {
  readonly edge: ArchitectureEdge;
};

export function ArchitectureEdgePath({ edge }: ArchitectureEdgePathProps) {
  const options = {
    stroke: ARCHITECTURE_COLORS.edge,
    strokeWidth: ARCHITECTURE_ROUGH.edgeStroke,
    disableMultiStroke: true,
  };
  const line = roughPolyline(`edge-${edge.id}`, edge.points, options);
  const heads = arrowheadsOf(edge).flatMap((segment, index) =>
    roughPolyline(`edge-${edge.id}-head-${index}`, segment, { ...options, roughness: 0.4 }),
  );
  return (
    <g>
      <RoughPaths paths={[...line, ...heads]} />
    </g>
  );
}
