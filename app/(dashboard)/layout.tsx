import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AppSidebar } from "@/app/_components/dashboard/app-sidebar";
import { AppTopbar } from "@/app/_components/dashboard/app-topbar";
import { SidebarInset, SidebarProvider } from "@/app/_components/ui/sidebar";
import { SEO } from "@/app/_constants/seo";
import { isAdmin } from "@/app/_server/admin";
import { getDailyQuota } from "@/app/_server/quota";
import { countPendingFeedback } from "@/app/_server/review";
import { requireSession } from "@/app/_server/session";

const SIDEBAR_COOKIE = "sidebar_state";

export const metadata: Metadata = { robots: SEO.noIndex };

export default async function DashboardLayout({ children }: LayoutProps<"/">) {
  const session = await requireSession();
  const [quota, cookieStore, admin] = await Promise.all([getDailyQuota(session.user.id), cookies(), isAdmin(session.user.id)]);
  const pendingReviews = admin ? await countPendingFeedback() : 0;
  return (
    <SidebarProvider defaultOpen={cookieStore.get(SIDEBAR_COOKIE)?.value !== "false"}>
      <AppSidebar user={{ name: session.user.name, email: session.user.email }} admin={admin ? { pendingReviews } : null} />
      <SidebarInset>
        <AppTopbar quota={quota} />
        <main id="main" className="flex-1 px-4 py-8 sm:px-8">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
