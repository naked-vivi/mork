import { ARCHITECTURE_SPACING, ARCHITECTURE_TYPE } from "@/app/_constants/architecture";

const HASH_PRIME = 31;
const HASH_MODULO = 2_147_483_647;
const RADIANS_PER_DEGREE = Math.PI / 180;

export const seedFrom = (id: string): number =>
  [...id].reduce((hash, char) => (hash * HASH_PRIME + char.charCodeAt(0)) % HASH_MODULO, 7) + 1;

export const lineHeightOf = (fontSize: number): number => fontSize * ARCHITECTURE_TYPE.lineHeight;

export const textWidthOf = (text: string, fontSize: number): number =>
  Math.ceil(text.length * fontSize * ARCHITECTURE_TYPE.charWidth);

export const baselineOf = (top: number, fontSize: number): number => top + fontSize * ARCHITECTURE_TYPE.baseline;

export const roundedRectPath = ({ x, y, width, height }: ArchitectureBox, radius: number): string => {
  const r = Math.min(radius, width / 2, height / 2);
  return [
    `M ${x + r} ${y}`,
    `L ${x + width - r} ${y}`,
    `Q ${x + width} ${y} ${x + width} ${y + r}`,
    `L ${x + width} ${y + height - r}`,
    `Q ${x + width} ${y + height} ${x + width - r} ${y + height}`,
    `L ${x + r} ${y + height}`,
    `Q ${x} ${y + height} ${x} ${y + height - r}`,
    `L ${x} ${y + r}`,
    `Q ${x} ${y} ${x + r} ${y}`,
    "Z",
  ].join(" ");
};

const arrowheadAt = (tip: ArchitecturePoint, from: ArchitecturePoint): readonly ArchitectureSegment[] => {
  const angle = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
  const spread = ARCHITECTURE_SPACING.arrowHeadAngle * RADIANS_PER_DEGREE;
  const size = ARCHITECTURE_SPACING.arrowHead;
  const wing = (offset: number): ArchitecturePoint => [
    tip[0] - size * Math.cos(angle + offset),
    tip[1] - size * Math.sin(angle + offset),
  ];
  return [
    [tip, wing(spread)],
    [tip, wing(-spread)],
  ];
};

export const arrowheadsOf = (edge: ArchitectureEdge): readonly ArchitectureSegment[] => {
  const points = edge.points;
  const end = arrowheadAt(points[points.length - 1], points[points.length - 2]);
  return edge.twoWay ? [...end, ...arrowheadAt(points[0], points[1])] : end;
};

export const labelAnchorOf = (points: readonly ArchitecturePoint[]): ArchitecturePoint => {
  const index = Math.floor((points.length - 2) / 2);
  const [a, b] = [points[index], points[index + 1]];
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
};

export const labelBoxOf = (edge: ArchitectureEdge): ArchitectureBox | null => {
  if (!edge.label) return null;
  const [cx, cy] = labelAnchorOf(edge.points);
  const width = textWidthOf(edge.label, ARCHITECTURE_TYPE.edgeLabel) + ARCHITECTURE_SPACING.labelPadX * 2;
  const height = lineHeightOf(ARCHITECTURE_TYPE.edgeLabel) + ARCHITECTURE_SPACING.labelPadY * 2;
  return { x: cx - width / 2, y: cy - height / 2, width, height };
};

export const nodeTextLayoutOf = (node: ArchitectureNode): ArchitectureNodeTextLayout => {
  const { nodePadding, titleGap, logoSize } = ARCHITECTURE_SPACING;
  const titleTop = node.y + nodePadding;
  const firstDetail = titleTop + lineHeightOf(ARCHITECTURE_TYPE.nodeTitle) + titleGap;
  const detailLine = lineHeightOf(ARCHITECTURE_TYPE.nodeDetail);
  return {
    titleTop,
    detailTops: node.details.map((_, index) => firstDetail + index * detailLine),
    textX: node.x + nodePadding,
    logo: [node.x + node.width - nodePadding - logoSize, node.y + nodePadding - 1],
  };
};

export const groupTextLayoutOf = (group: ArchitectureGroup): ArchitectureGroupTextLayout => {
  const { groupPadding, groupNoteGap } = ARCHITECTURE_SPACING;
  const titleTop = group.y + groupPadding - 4;
  return {
    titleTop,
    noteTop: titleTop + lineHeightOf(ARCHITECTURE_TYPE.groupTitle) + groupNoteGap,
    textX: group.x + groupPadding,
  };
};

export const legendRowTopOf = (legend: ArchitectureLegend, index: number): number =>
  legend.y + lineHeightOf(ARCHITECTURE_TYPE.legendTitle) + ARCHITECTURE_SPACING.legendGap + index * ARCHITECTURE_SPACING.legendRow;
