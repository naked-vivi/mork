type ArchitectureTone = "user" | "edge" | "server" | "ai" | "storage" | "external";

type ArchitectureLogoSlug =
  | "nextdotjs"
  | "betterauth"
  | "prisma"
  | "claude"
  | "anthropic"
  | "googlegemini"
  | "neon"
  | "cloudflare";

type ArchitecturePoint = readonly [number, number];

type ArchitectureBox = {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
};

type ArchitectureToneStyle = {
  readonly stroke: string;
  readonly fill: string;
  readonly frameFill: string;
};

type ArchitectureGroup = ArchitectureBox & {
  readonly id: string;
  readonly title: string;
  readonly note?: string;
  readonly tone: ArchitectureTone;
};

type ArchitectureNode = ArchitectureBox & {
  readonly id: string;
  readonly title: string;
  readonly details: readonly string[];
  readonly tone: ArchitectureTone;
  readonly logo?: ArchitectureLogoSlug;
};

type ArchitectureEdge = {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly points: readonly ArchitecturePoint[];
  readonly label?: string;
  readonly twoWay?: boolean;
};

type ArchitectureLegendItem = {
  readonly tone: ArchitectureTone;
  readonly label: string;
};

type ArchitectureLegend = {
  readonly x: number;
  readonly y: number;
  readonly title: string;
  readonly items: readonly ArchitectureLegendItem[];
  readonly arrowLabel: string;
};

type ArchitectureLogo = {
  readonly title: string;
  readonly path: string;
  readonly color: string;
};

type ArchitectureModel = {
  readonly title: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly width: number;
  readonly height: number;
  readonly groups: readonly ArchitectureGroup[];
  readonly nodes: readonly ArchitectureNode[];
  readonly edges: readonly ArchitectureEdge[];
  readonly legend: ArchitectureLegend;
  readonly flow: readonly string[];
};

type ArchitectureSegment = readonly [ArchitecturePoint, ArchitecturePoint];

type ArchitectureNodeTextLayout = {
  readonly titleTop: number;
  readonly detailTops: readonly number[];
  readonly textX: number;
  readonly logo: ArchitecturePoint;
};

type ArchitectureGroupTextLayout = {
  readonly titleTop: number;
  readonly noteTop: number;
  readonly textX: number;
};
