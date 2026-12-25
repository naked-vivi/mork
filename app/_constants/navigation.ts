
import { TbAdjustmentsHorizontal, TbBooks, TbClipboardCheck, TbMessageHeart, TbMicrophone, TbWaveSine } from "react-icons/tb";
import { FEEDBACK_PATH } from "@/app/_constants/feedback";
import { REVIEW_COPY, REVIEW_PATH } from "@/app/_constants/review";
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
  { label: "Feedback", href: FEEDBACK_PATH, icon: TbMessageHeart },
];

export const ADMIN_NAV: AppNavItem = { label: REVIEW_COPY.navLabel, href: REVIEW_PATH, icon: TbClipboardCheck };

export const APP_SIDEBAR = {
  tagline: "Dialogue audio studio",
} as const;
