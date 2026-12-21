import { AudioLines, Library, Mic, Settings2 } from "lucide-react";

export const MARKETING_NAV: readonly NavLink[] = [
  { label: "How it Works", href: "/#how-it-works" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Case Study", href: "/#case-study" },
  { label: "FAQ", href: "/#faq" },
];

export const APP_NAV: readonly AppNavItem[] = [
  { label: "Library", href: "/dashboard", icon: Library },
  { label: "New dialogue", href: "/studio/new", icon: AudioLines },
  { label: "Voices", href: "/voices", icon: Mic },
  { label: "Settings", href: "/settings", icon: Settings2 },
];
