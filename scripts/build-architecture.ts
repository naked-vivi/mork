import { writeFileSync } from "node:fs";
import {
  ARCHITECTURE,
  ARCHITECTURE_COLORS,
  ARCHITECTURE_LOGOS,
  ARCHITECTURE_SPACING,
  ARCHITECTURE_TONES,
  ARCHITECTURE_TYPE,
} from "@/app/_constants/architecture";
import {
  groupTextLayoutOf,
  labelAnchorOf,
  legendRowTopOf,
  lineHeightOf,
  nodeTextLayoutOf,
  seedFrom,
  textWidthOf,
} from "@/app/_lib/architecture/diagram-geometry";

type ExcalidrawElement = Readonly<Record<string, unknown>> & { readonly id: string; readonly type: string };

type ExcalidrawFile = {
  readonly mimeType: string;
  readonly id: string;
  readonly dataURL: string;
  readonly created: number;
};

const OUTPUT = "docs/mork-architecture.excalidraw";
const UPDATED = Date.UTC(2026, 11, 21);
const FONT_FAMILY_EXCALIFONT = 5;
const TEXT_LINE_HEIGHT = 1.25;
const ROUNDNESS_ADAPTIVE = 3;
const STROKE = { frame: 1, node: 2, edge: 2 } as const;
const HEADER = { x: 24, top: 30, gap: 8 } as const;
const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const ICON_GRID = 24;

const fractionalIndex = (position: number): string =>
  position < BASE62.length
    ? `a${BASE62[position]}`
    : `b${BASE62[Math.floor((position - BASE62.length) / BASE62.length)]}${BASE62[(position - BASE62.length) % BASE62.length]}`;

const base = (id: string, type: string, box: ArchitectureBox) => ({
  id,
  type,
  x: box.x,
  y: box.y,
  width: box.width,
  height: box.height,
  angle: 0,
  strokeColor: ARCHITECTURE_COLORS.text,
  backgroundColor: "transparent",
  fillStyle: "solid",
  strokeWidth: STROKE.node,
  strokeStyle: "solid",
  roughness: 1,
  opacity: 100,
  groupIds: [] as readonly string[],
  frameId: null,
  roundness: null as { type: number } | null,
  seed: seedFrom(id),
  version: 1,
  versionNonce: seedFrom(`${id}-nonce`),
  isDeleted: false,
  boundElements: [] as readonly { type: string; id: string }[],
  updated: UPDATED,
  link: null,
  locked: false,
});

const textElement = (
  id: string,
  text: string,
  at: ArchitecturePoint,
  fontSize: number,
  color: string,
  extra: Readonly<Record<string, unknown>> = {},
): ExcalidrawElement => {
  const lines = text.split("\n");
  const width = Math.max(...lines.map((line) => textWidthOf(line, fontSize)));
  const height = lines.length * fontSize * TEXT_LINE_HEIGHT;
  return {
    ...base(id, "text", { x: at[0], y: at[1], width, height }),
    strokeColor: color,
    text,
    originalText: text,
    fontSize,
    fontFamily: FONT_FAMILY_EXCALIFONT,
    textAlign: "left",
    verticalAlign: "top",
    containerId: null,
    autoResize: true,
    lineHeight: TEXT_LINE_HEIGHT,
    ...extra,
  };
};

const boundArrowsOf = (nodeId: string) =>
  ARCHITECTURE.edges
    .filter((edge) => edge.from === nodeId || edge.to === nodeId)
    .map((edge) => ({ type: "arrow", id: `edge-${edge.id}` }));

const groupElements = (group: ArchitectureGroup): readonly ExcalidrawElement[] => {
  const tone = ARCHITECTURE_TONES[group.tone];
  const layout = groupTextLayoutOf(group);
  const groupIds = [`frame-${group.id}`];
  const frame = {
    ...base(`frame-${group.id}`, "rectangle", group),
    strokeColor: tone.stroke,
    backgroundColor: tone.frameFill,
    strokeWidth: STROKE.frame,
    strokeStyle: "dashed",
    roundness: { type: ROUNDNESS_ADAPTIVE },
    groupIds,
  };
  const title = textElement(`frame-${group.id}-title`, group.title, [layout.textX, layout.titleTop], ARCHITECTURE_TYPE.groupTitle, tone.stroke, { groupIds });
  const note = group.note
    ? [textElement(`frame-${group.id}-note`, group.note, [layout.textX, layout.noteTop], ARCHITECTURE_TYPE.groupNote, ARCHITECTURE_COLORS.muted, { groupIds })]
    : [];
  return [frame, title, ...note];
};

const nodeElements = (node: ArchitectureNode): readonly ExcalidrawElement[] => {
  const tone = ARCHITECTURE_TONES[node.tone];
  const layout = nodeTextLayoutOf(node);
  const groupIds = [`node-${node.id}-group`];
  const box = {
    ...base(`node-${node.id}`, "rectangle", node),
    strokeColor: tone.stroke,
    backgroundColor: tone.fill,
    roundness: { type: ROUNDNESS_ADAPTIVE },
    groupIds,
    boundElements: boundArrowsOf(node.id),
  };
  const title = textElement(`node-${node.id}-title`, node.title, [layout.textX, layout.titleTop], ARCHITECTURE_TYPE.nodeTitle, ARCHITECTURE_COLORS.text, { groupIds });
  const details = textElement(
    `node-${node.id}-details`,
    node.details.join("\n"),
    [layout.textX, layout.detailTops[0]],
    ARCHITECTURE_TYPE.nodeDetail,
    ARCHITECTURE_COLORS.muted,
    { groupIds, lineHeight: ARCHITECTURE_TYPE.lineHeight, height: node.details.length * lineHeightOf(ARCHITECTURE_TYPE.nodeDetail) },
  );
  const logo = node.logo
    ? [
        {
          ...base(`node-${node.id}-logo`, "image", {
            x: layout.logo[0],
            y: layout.logo[1],
            width: ARCHITECTURE_SPACING.logoSize,
            height: ARCHITECTURE_SPACING.logoSize,
          }),
          strokeColor: "transparent",
          groupIds,
          fileId: `logo-${node.logo}`,
          status: "saved",
          scale: [1, 1],
          crop: null,
        },
      ]
    : [];
  return [box, title, details, ...logo];
};

const edgeElements = (edge: ArchitectureEdge, binds = true): readonly ExcalidrawElement[] => {
  const [origin] = edge.points;
  const xs = edge.points.map(([x]) => x);
  const ys = edge.points.map(([, y]) => y);
  const labelId = `edge-${edge.id}-label`;
  const arrow = {
    ...base(`edge-${edge.id}`, "arrow", {
      x: origin[0],
      y: origin[1],
      width: Math.max(...xs) - Math.min(...xs),
      height: Math.max(...ys) - Math.min(...ys),
    }),
    strokeColor: ARCHITECTURE_COLORS.edge,
    strokeWidth: STROKE.edge,
    points: edge.points.map(([x, y]) => [x - origin[0], y - origin[1]]),
    lastCommittedPoint: null,
    startBinding: binds ? { elementId: `node-${edge.from}`, focus: 0, gap: 1 } : null,
    endBinding: binds ? { elementId: `node-${edge.to}`, focus: 0, gap: 1 } : null,
    startArrowhead: edge.twoWay ? "arrow" : null,
    endArrowhead: "arrow",
    elbowed: false,
    boundElements: edge.label ? [{ type: "text", id: labelId }] : [],
  };
  if (!edge.label) return [arrow];
  const [cx, cy] = labelAnchorOf(edge.points);
  const width = textWidthOf(edge.label, ARCHITECTURE_TYPE.edgeLabel);
  const height = ARCHITECTURE_TYPE.edgeLabel * TEXT_LINE_HEIGHT;
  const label = textElement(labelId, edge.label, [cx - width / 2, cy - height / 2], ARCHITECTURE_TYPE.edgeLabel, ARCHITECTURE_COLORS.edgeLabel, {
    textAlign: "center",
    verticalAlign: "middle",
    containerId: arrow.id,
  });
  return [arrow, label];
};

const legendElements = (legend: ArchitectureLegend): readonly ExcalidrawElement[] => {
  const groupIds = ["legend"];
  const { legendSwatch, legendGap, legendArrow } = ARCHITECTURE_SPACING;
  const title = textElement("legend-title", legend.title, [legend.x, legend.y], ARCHITECTURE_TYPE.legendTitle, ARCHITECTURE_COLORS.text, { groupIds });
  const items = legend.items.flatMap((item, index) => {
    const top = legendRowTopOf(legend, index);
    const tone = ARCHITECTURE_TONES[item.tone];
    return [
      {
        ...base(`legend-${item.tone}`, "rectangle", { x: legend.x, y: top, width: legendSwatch, height: legendSwatch }),
        strokeColor: tone.stroke,
        backgroundColor: tone.fill,
        roundness: { type: ROUNDNESS_ADAPTIVE },
        groupIds,
      },
      textElement(`legend-${item.tone}-label`, item.label, [legend.x + legendSwatch + legendGap, top], ARCHITECTURE_TYPE.legendItem, ARCHITECTURE_COLORS.muted, { groupIds }),
    ];
  });
  const arrowTop = legendRowTopOf(legend, legend.items.length);
  const arrowMid = arrowTop + legendSwatch / 2;
  const sample = edgeElements(
    { id: "legend-arrow", from: "legend", to: "legend", points: [[legend.x, arrowMid], [legend.x + legendArrow, arrowMid]] },
    false,
  ).map((element) => ({ ...element, groupIds }));
  const arrowLabel = textElement("legend-arrow-label", legend.arrowLabel, [legend.x + legendArrow + legendGap, arrowTop], ARCHITECTURE_TYPE.legendItem, ARCHITECTURE_COLORS.muted, { groupIds });
  return [title, ...items, ...sample, arrowLabel];
};

const headerElements = (): readonly ExcalidrawElement[] => {
  const subtitleTop = HEADER.top + lineHeightOf(ARCHITECTURE_TYPE.title) + HEADER.gap;
  return [
    textElement("title", ARCHITECTURE.title, [HEADER.x, HEADER.top], ARCHITECTURE_TYPE.title, ARCHITECTURE_COLORS.text),
    textElement("subtitle", ARCHITECTURE.subtitle, [HEADER.x, subtitleTop], ARCHITECTURE_TYPE.subtitle, ARCHITECTURE_COLORS.muted),
  ];
};

const logoFile = (slug: ArchitectureLogoSlug): ExcalidrawFile => {
  const logo = ARCHITECTURE_LOGOS[slug];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ICON_GRID} ${ICON_GRID}"><path fill="${logo.color}" d="${logo.path}"/></svg>`;
  return {
    mimeType: "image/svg+xml",
    id: `logo-${slug}`,
    dataURL: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`,
    created: UPDATED,
  };
};

const validate = (elements: readonly ExcalidrawElement[], files: Readonly<Record<string, ExcalidrawFile>>): readonly string[] => {
  const ids = new Set(elements.map((element) => element.id));
  const duplicates = elements.length === ids.size ? [] : ["duplicate element ids"];
  const references = elements.flatMap((element) => {
    const bound = (element.boundElements as readonly { id: string }[] | null) ?? [];
    const bindings = [element.startBinding, element.endBinding]
      .filter((binding): binding is { elementId: string } => Boolean(binding))
      .map((binding) => binding.elementId);
    const container = typeof element.containerId === "string" ? [element.containerId] : [];
    const missing = [...bound.map((entry) => entry.id), ...bindings, ...container].filter((id) => !ids.has(id));
    const file = element.type === "image" && !files[element.fileId as string] ? [`missing file ${String(element.fileId)}`] : [];
    return [...missing.map((id) => `${element.id} references missing ${id}`), ...file];
  });
  return [...duplicates, ...references];
};

const buildScene = () => {
  const ordered = [
    ...headerElements(),
    ...ARCHITECTURE.groups.flatMap(groupElements),
    ...ARCHITECTURE.edges.flatMap((edge) => edgeElements(edge)),
    ...ARCHITECTURE.nodes.flatMap(nodeElements),
    ...legendElements(ARCHITECTURE.legend),
  ];
  const elements = ordered.map((element, position) => ({ ...element, index: fractionalIndex(position) }));
  const slugs = [...new Set(ARCHITECTURE.nodes.flatMap((node) => (node.logo ? [node.logo] : [])))];
  const files = Object.fromEntries(slugs.map((slug) => [`logo-${slug}`, logoFile(slug)]));
  return { elements, files };
};

const { elements, files } = buildScene();
const problems = validate(elements, files);

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

const scene = {
  type: "excalidraw",
  version: 2,
  source: "https://excalidraw.com",
  elements,
  appState: { viewBackgroundColor: ARCHITECTURE_COLORS.canvas, gridSize: 20, gridStep: 5, gridModeEnabled: false },
  files,
};

writeFileSync(OUTPUT, `${JSON.stringify(scene, null, 2)}\n`);
console.log(`Wrote ${OUTPUT}: ${elements.length} elements, ${Object.keys(files).length} logos`);
