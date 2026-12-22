type OgPoint = readonly [number, number];

type OgRoughStyle = {
  readonly seed: number;
  readonly stroke?: string;
  readonly strokeWidth?: number;
  readonly fill?: string;
  readonly fillStyle?: "solid" | "hachure";
  readonly hachureGap?: number;
  readonly hachureAngle?: number;
  readonly fillWeight?: number;
  readonly roughness?: number;
  readonly bowing?: number;
};

type OgShape =
  | { readonly kind: "rectangle"; readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly style: OgRoughStyle }
  | { readonly kind: "circle"; readonly x: number; readonly y: number; readonly diameter: number; readonly style: OgRoughStyle }
  | { readonly kind: "line" | "polygon" | "curve" | "arrow"; readonly points: readonly OgPoint[]; readonly style: OgRoughStyle };

type OgLabel = {
  readonly text: string;
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly color?: string;
  readonly width?: number;
  readonly lineHeight?: number;
  readonly prefix?: string;
  readonly prefixColor?: string;
};

type OgPath = {
  readonly d: string;
  readonly stroke: string;
  readonly strokeWidth: number;
  readonly fill: string;
};
