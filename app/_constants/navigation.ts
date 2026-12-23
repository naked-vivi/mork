
import { TbAdjustmentsHorizontal, TbBooks, TbMicrophone, TbWaveSine } from "react-icons/tb";
export const MARKETING_NAV: readonly NavLink[] = [
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Case Study", href: "/#case-study" },
  { label: "FAQ", href: "/#faq" },
];

export const APP_NAV: readonly AppNavItem[] = [
  { label: "Library", href: "/dashboard", icon: TbBooks },
  { label: "New dialogue", href: "/studio/new", icon: TbWaveSine },
  { label: "Voices", href: "/voices", icon: TbMicrophone },
  { label: "Settings", href: "/settings", icon: TbAdjustmentsHorizontal },
];

export const APP_SIDEBAR = {
  tagline: "Dialogue audio studio",
} as const;
