import {
  ARCHITECTURE_COLORS,
  ARCHITECTURE_ROUGH,
  ARCHITECTURE_SPACING,
  ARCHITECTURE_TONES,
  ARCHITECTURE_TYPE,
} from "@/app/_constants/architecture";
import { baselineOf, groupTextLayoutOf } from "@/app/_lib/architecture/diagram-geometry";
import { roughRoundedRect } from "@/app/_lib/architecture/rough-shapes";
import { RoughPaths } from "./rough-paths";

type ArchitectureGroupFrameProps = {
  readonly group: ArchitectureGroup;
};

export function ArchitectureGroupFrame({ group }: ArchitectureGroupFrameProps) {
  const tone = ARCHITECTURE_TONES[group.tone];
  const layout = groupTextLayoutOf(group);
  const paths = roughRoundedRect(`group-${group.id}`, group, ARCHITECTURE_SPACING.frameRadius, {
    stroke: tone.stroke,
    strokeWidth: ARCHITECTURE_ROUGH.frameStroke,
    fill: tone.frameFill,
    fillStyle: "solid",
    disableMultiStroke: true,
  });
  return (
    <g>
      <RoughPaths paths={paths} dash={ARCHITECTURE_ROUGH.dash} />
      <text
        x={layout.textX}
        y={baselineOf(layout.titleTop, ARCHITECTURE_TYPE.groupTitle)}
        fontSize={ARCHITECTURE_TYPE.groupTitle}
        fill={tone.stroke}
      >
        {group.title}
      </text>
      {group.note ? (
        <text
          x={layout.textX}
          y={baselineOf(layout.noteTop, ARCHITECTURE_TYPE.groupNote)}
          fontSize={ARCHITECTURE_TYPE.groupNote}
          fill={ARCHITECTURE_COLORS.muted}
        >
          {group.note}
        </text>
      ) : null}
    </g>
  );
}
