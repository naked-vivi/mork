import { cn } from "@/app/_lib/utils";
import { ARCHITECTURE, ARCHITECTURE_COLORS, ARCHITECTURE_TYPE } from "@/app/_constants/architecture";
import { ArchitectureEdgeLabel } from "./architecture-edge-label";
import { ArchitectureEdgePath } from "./architecture-edge-path";
import { ArchitectureGroupFrame } from "./architecture-group-frame";
import { ArchitectureLegendKey } from "./architecture-legend-key";
import { ArchitectureNodeBox } from "./architecture-node-box";
import { baselineOf, lineHeightOf } from "@/app/_lib/architecture/diagram-geometry";
import { handFont } from "./hand-font";

const TITLE_ID = "mork-architecture-title";
const DESC_ID = "mork-architecture-desc";
const HEADER = { x: 24, top: 30, gap: 8 } as const;

type ArchitectureDiagramProps = {
  readonly className?: string;
};

export function ArchitectureDiagram({ className }: ArchitectureDiagramProps) {
  const { width, height, groups, nodes, edges, legend } = ARCHITECTURE;
  const subtitleTop = HEADER.top + lineHeightOf(ARCHITECTURE_TYPE.title) + HEADER.gap;
  return (
    <figure className={cn("w-full", className)}>
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby={`${TITLE_ID} ${DESC_ID}`}
          className={cn(handFont.className, "block h-auto w-full min-w-[1080px]")}
        >
          <title id={TITLE_ID}>{ARCHITECTURE.title}</title>
          <desc id={DESC_ID}>{ARCHITECTURE.summary}</desc>
          <rect width={width} height={height} fill={ARCHITECTURE_COLORS.canvas} />
          <text
            x={HEADER.x}
            y={baselineOf(HEADER.top, ARCHITECTURE_TYPE.title)}
            fontSize={ARCHITECTURE_TYPE.title}
            fill={ARCHITECTURE_COLORS.text}
          >
            {ARCHITECTURE.title}
          </text>
          <text
            x={HEADER.x}
            y={baselineOf(subtitleTop, ARCHITECTURE_TYPE.subtitle)}
            fontSize={ARCHITECTURE_TYPE.subtitle}
            fill={ARCHITECTURE_COLORS.muted}
          >
            {ARCHITECTURE.subtitle}
          </text>
          {groups.map((group) => (
            <ArchitectureGroupFrame key={group.id} group={group} />
          ))}
          {edges.map((edge) => (
            <ArchitectureEdgePath key={edge.id} edge={edge} />
          ))}
          {nodes.map((node) => (
            <ArchitectureNodeBox key={node.id} node={node} />
          ))}
          {edges.map((edge) => (
            <ArchitectureEdgeLabel key={edge.id} edge={edge} />
          ))}
          <ArchitectureLegendKey legend={legend} />
        </svg>
      </div>
      <ol className="sr-only">
        {ARCHITECTURE.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </figure>
  );
}
