export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const NAV_SPRING = { type: "spring", stiffness: 100, damping: 20, mass: 1 } as const;

export const WHEEL_SPRING = { damping: 30, stiffness: 200, mass: 0.5 } as const;

export const COUNT_SPRING = { stiffness: 50, damping: 30, restDelta: 0.001 } as const;

export const NAV_WIDTH = { idle: "42rem", scrolled: "56rem", open: "100%" } as const;

export const NAV_SCROLL_THRESHOLD = 50;

export const SMOOTH_SCROLL = {
  duration: 1.6,
  wheelMultiplier: 1,
  touchMultiplier: 2,
  anchorOffset: -100,
} as const;

export const HERO_WHEEL = {
  radius: 1000,
  cardWidth: 350,
  cardHeight: 275,
  secondsPerTurn: 100,
  initialRotation: -90,
  trackLineOffset: 25,
} as const;

export const DITHER = {
  hero: { color: "#ffd900", ditherSize: 3, radius: 0.075, exponent: 3, decay: 0.005, intensity: 0.5 },
  cta: { color: "#000000", ditherSize: 3, radius: 0.1, exponent: 3, decay: 0.005, intensity: 0.5, opacity: 0.1 },
} as const;

export const DITHER_ENGINE = {
  maxPixelRatio: 2,
  maxSimulationPixels: 2_400_000,
  referenceHeight: 1080,
  speedSmoothing: 0.1,
} as const;

export const MENU_CARD_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
};

export const MENU_ACTIONS_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
};
