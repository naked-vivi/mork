import Link from "next/link";
import { MorkMark } from "@/app/_components/brand/mork-mark";
import { SITE } from "@/app/_constants/site";
import { cn } from "@/app/_lib/utils";

export function MorkLogo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      aria-label={`${SITE.name} home`}
      className={cn("inline-flex items-center gap-2 rounded-md text-lg font-bold tracking-tight lowercase outline-none focus-visible:ring-3 focus-visible:ring-ring/50", className)}
    >
      <MorkMark />
      <span>{SITE.name}</span>
    </Link>
  );
}
