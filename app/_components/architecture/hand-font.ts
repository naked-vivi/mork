import localFont from "next/font/local";

export const handFont = localFont({
  src: "../../_fonts/Excalifont-Regular.woff2",
  variable: "--font-hand",
  display: "swap",
  fallback: ["ui-rounded", "Comic Sans MS", "cursive"],
});
