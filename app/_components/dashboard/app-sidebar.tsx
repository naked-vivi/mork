"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MorkMark } from "@/app/_components/brand/mork-mark";
import { UserMenu } from "@/app/_components/dashboard/user-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/app/_components/ui/sidebar";
import { ADMIN_NAV, APP_NAV, APP_SIDEBAR } from "@/app/_constants/navigation";
import { REVIEW_COPY } from "@/app/_constants/review";
import { SITE } from "@/app/_constants/site";

const isActivePath = (pathname: string, href: string) => pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));

type AppSidebarProps = {
  user: { name: string; email: string };
  admin: { pendingReviews: number } | null;
};

export function AppSidebar({ user, admin }: AppSidebarProps) {
  const pathname = usePathname();
  const AdminIcon = ADMIN_NAV.icon;
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 justify-center border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg" tooltip={SITE.name} className="gap-3 [&_svg]:size-8">
              <Link href="/dashboard">
                <MorkMark />
                <span className="flex min-w-0 flex-col gap-0.5 leading-none">
                  <span className="text-base font-bold tracking-tight lowercase">{SITE.name}</span>
                  <span className="truncate text-xs text-muted-foreground">{APP_SIDEBAR.tagline}</span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {APP_NAV.map(({ label, href, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton asChild tooltip={label} isActive={isActivePath(pathname, href)}>
                    <Link href={href}>
                      <Icon />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {admin ? (
          <SidebarGroup>
            <SidebarGroupLabel>{REVIEW_COPY.navGroup}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip={ADMIN_NAV.label} isActive={isActivePath(pathname, ADMIN_NAV.href)}>
                    <Link href={ADMIN_NAV.href}>
                      <AdminIcon />
                      <span>{ADMIN_NAV.label}</span>
                    </Link>
                  </SidebarMenuButton>
                  {admin.pendingReviews > 0 ? (
                    <SidebarMenuBadge className="top-1/2! right-2 -translate-y-1/2 bg-brand text-brand-foreground peer-hover/menu-button:text-brand-foreground peer-data-active/menu-button:text-brand-foreground">
                      <span aria-hidden="true">{admin.pendingReviews}</span>
                      <span className="sr-only">{REVIEW_COPY.pendingBadge(admin.pendingReviews)}</span>
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ) : null}
      </SidebarContent>
      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <UserMenu user={user} />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
