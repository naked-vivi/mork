"use client";

import { TbAdjustmentsHorizontal, TbLoader2, TbLogout, TbSelector } from "react-icons/tb";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/app/_components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/app/_components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/_components/ui/dropdown-menu";
import { SidebarMenuButton } from "@/app/_components/ui/sidebar";
import { SIGN_OUT_DIALOG } from "@/app/_constants/account";
import { AUTH } from "@/app/_constants/auth";
import { authClient } from "@/app/_lib/auth-client";
import { initials } from "@/app/_lib/format";
import { notifyError } from "@/app/_lib/notify";

export function UserMenu({ user }: { user: { name: string; email: string } }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const signOut = async () => {
    setSigningOut(true);
    const { error } = await authClient.signOut();
    if (error) {
      setSigningOut(false);
      notifyError(SIGN_OUT_DIALOG.failed);
      return;
    }
    router.replace(AUTH.loginPath);
    router.refresh();
  };

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent" aria-label="Account menu">
            <Avatar className="size-8 rounded-lg">
              <AvatarFallback className="rounded-lg text-xs">{initials(user.name)}</AvatarFallback>
            </Avatar>
            <span className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <span className="truncate text-xs text-muted-foreground">{user.email}</span>
            </span>
            <TbSelector className="ml-auto size-4 text-muted-foreground" />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="bottom" align="start" className="w-(--radix-dropdown-menu-trigger-width) min-w-56">
          <DropdownMenuLabel className="truncate text-xs font-normal text-muted-foreground">{user.email}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href={AUTH.settingsPath}>
              <TbAdjustmentsHorizontal />
              Settings
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setConfirming(true)}>
            <TbLogout />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog open={confirming} onOpenChange={(open) => !signingOut && setConfirming(open)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{SIGN_OUT_DIALOG.title}</AlertDialogTitle>
            <AlertDialogDescription>{SIGN_OUT_DIALOG.description}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={signingOut}>{SIGN_OUT_DIALOG.cancel}</AlertDialogCancel>
            <AlertDialogAction
              disabled={signingOut}
              aria-busy={signingOut}
              onClick={(event) => {
                event.preventDefault();
                void signOut();
              }}
            >
              {signingOut ? <TbLoader2 data-icon="inline-start" className="animate-spin" /> : <TbLogout data-icon="inline-start" />}
              {signingOut ? SIGN_OUT_DIALOG.pending : SIGN_OUT_DIALOG.confirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
