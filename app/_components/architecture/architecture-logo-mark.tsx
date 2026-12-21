import { ARCHITECTURE_LOGOS, ARCHITECTURE_SPACING } from "@/app/_constants/architecture";

const ICON_GRID = 24;

type ArchitectureLogoMarkProps = {
  readonly slug: ArchitectureLogoSlug;
  readonly at: ArchitecturePoint;
};

export function ArchitectureLogoMark({ slug, at }: ArchitectureLogoMarkProps) {
  const logo = ARCHITECTURE_LOGOS[slug];
  const scale = ARCHITECTURE_SPACING.logoSize / ICON_GRID;
  return (
    <g transform={`translate(${at[0]} ${at[1]}) scale(${scale})`} aria-hidden="true">
      <path d={logo.path} fill={logo.color} />
    </g>
  );
}
