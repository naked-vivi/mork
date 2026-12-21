import { SiteFooter } from "@/app/_components/marketing/site-footer";
import { SiteHeader } from "@/app/_components/marketing/site-header";
import { SmoothScroll } from "@/app/_components/marketing/smooth-scroll";
import { ThemeFab } from "@/app/_components/marketing/theme-fab";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <SmoothScroll>
      <a
        href="#main-content"
        className="absolute top-4 -left-[9999px] z-[9999] rounded-md border-2 border-ring bg-background px-4 py-3 font-semibold text-foreground no-underline focus:left-4 focus:outline-2 focus:outline-offset-2 focus:outline-ring focus:outline-solid"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <ThemeFab />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </SmoothScroll>
  );
}
