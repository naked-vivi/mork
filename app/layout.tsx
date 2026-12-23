import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Noto_Sans_Myanmar, Noto_Sans_Thai } from "next/font/google";
import { MotionProvider } from "@/app/_components/providers/motion-provider";
import { ThemeProvider } from "@/app/_components/providers/theme-provider";
import { Toaster } from "@/app/_components/ui/sonner";
import { TooltipProvider } from "@/app/_components/ui/tooltip";
import { SITE } from "@/app/_constants/site";
import "./_styles/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const notoThai = Noto_Sans_Thai({ variable: "--font-noto-thai", subsets: ["thai"], preload: false });
const notoMyanmar = Noto_Sans_Myanmar({ variable: "--font-noto-myanmar", subsets: ["myanmar"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  title: { default: SITE.title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  appleWebApp: { title: SITE.name },
  openGraph: { title: SITE.title, description: SITE.description, url: SITE.url, siteName: SITE.name, type: "website" },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${notoThai.variable} ${notoMyanmar.variable}`}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <MotionProvider>
            <TooltipProvider delayDuration={200}>
              {children}
              <Toaster richColors closeButton />
            </TooltipProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
