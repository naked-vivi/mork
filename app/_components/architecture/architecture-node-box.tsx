import {
  ARCHITECTURE_COLORS,
  ARCHITECTURE_ROUGH,
  ARCHITECTURE_SPACING,
  ARCHITECTURE_TONES,
  ARCHITECTURE_TYPE,
} from "@/app/_constants/architecture";
import { ArchitectureLogoMark } from "./architecture-logo-mark";
import { baselineOf, nodeTextLayoutOf } from "@/app/_lib/architecture/diagram-geometry";
import { roughRoundedRect } from "@/app/_lib/architecture/rough-shapes";
import { RoughPaths } from "./rough-paths";

type ArchitectureNodeBoxProps = {
  readonly node: ArchitectureNode;
};

export function ArchitectureNodeBox({ node }: ArchitectureNodeBoxProps) {
  const tone = ARCHITECTURE_TONES[node.tone];
  const layout = nodeTextLayoutOf(node);
  const paths = roughRoundedRect(`node-${node.id}`, node, ARCHITECTURE_SPACING.nodeRadius, {
    stroke: tone.stroke,
    strokeWidth: ARCHITECTURE_ROUGH.nodeStroke,
    fill: tone.fill,
    fillStyle: "solid",
  });
  return (
    <g>
      <RoughPaths paths={paths} />
      <text
        x={layout.textX}
        y={baselineOf(layout.titleTop, ARCHITECTURE_TYPE.nodeTitle)}
        fontSize={ARCHITECTURE_TYPE.nodeTitle}
        fill={ARCHITECTURE_COLORS.text}
      >
        {node.title}
      </text>
      {node.details.map((detail, index) => (
        <text
          key={detail}
          x={layout.textX}
          y={baselineOf(layout.detailTops[index], ARCHITECTURE_TYPE.nodeDetail)}
          fontSize={ARCHITECTURE_TYPE.nodeDetail}
          fill={ARCHITECTURE_COLORS.muted}
        >
          {detail}
        </text>
      ))}
      {node.logo ? <ArchitectureLogoMark slug={node.logo} at={layout.logo} /> : null}
    </g>
  );
}
