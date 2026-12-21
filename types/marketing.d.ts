type HeroChip = {
  readonly text: string;
  readonly chip?: "rounded" | "pill";
};

type CardArtKind =
  | { readonly type: "glyph"; readonly text: string; readonly lang: string }
  | { readonly type: "icon"; readonly icon: import("lucide-react").LucideIcon }
  | { readonly type: "waveform" };

type WheelCard = {
  readonly label: string;
  readonly art: CardArtKind;
};

type StepItem = {
  readonly title: string;
  readonly description: string;
  readonly icon: import("lucide-react").LucideIcon;
};

type FeatureArtKind = "script" | "regenerate" | "lesson";

type FeatureItem = {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly art: FeatureArtKind;
};

type StatItem = {
  readonly value: number;
  readonly suffix: string;
  readonly label: string;
  readonly decimals?: number;
};

type CarouselSlide = {
  readonly title: string;
  readonly description: string;
  readonly label: string;
  readonly detail: string;
};

type FaqItem = {
  readonly question: string;
  readonly answer: string;
};

type MenuLink = NavLink & {
  readonly badge?: string;
};

type MenuGroup = {
  readonly id: string;
  readonly title: string;
  readonly links: readonly MenuLink[];
};

type FooterLinkGroup = {
  readonly title: string;
  readonly links: readonly NavLink[];
};

type PillVariant = "brand" | "foreground" | "white" | "whiteRaised" | "background";
