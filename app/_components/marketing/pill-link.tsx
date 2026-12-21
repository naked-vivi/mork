import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { isExternalHref } from "@/app/_lib/labels";
import { cn } from "@/app/_lib/utils";

const BUTTON: Readonly<Record<PillVariant, string>> = {
  brand: "bg-brand text-black shadow-lg shadow-brand/25 hover:shadow-xl hover:shadow-brand/40",
  foreground: "bg-foreground text-background",
  white: "bg-white text-black hover:shadow-lg",
  whiteRaised: "bg-white text-black shadow-lg shadow-black/10 hover:bg-white/90 hover:shadow-xl hover:shadow-black/20",
  background: "bg-background text-foreground shadow-lg",
};

const CIRCLE: Readonly<Record<PillVariant, string>> = {
  brand: "bg-background text-foreground",
  foreground: "bg-background text-foreground",
  white: "bg-brand text-black",
  whiteRaised: "bg-brand text-black",
  background: "bg-foreground text-background",
};

type PillLinkProps = {
  href: string;
  label: string;
  variant: PillVariant;
  fullWidthOnMobile?: boolean;
  className?: string;
};

export function PillLink({ href, label, variant, fullWidthOnMobile = true, className }: PillLinkProps) {
  const external = isExternalHref(href);
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center justify-center gap-3 rounded-md py-3 pr-3 pl-5 font-medium transition-all duration-500 ease-out outline-none hover:rounded-[50px] focus-visible:ring-3 focus-visible:ring-ring/50",
        fullWidthOnMobile && "w-full sm:w-auto",
        BUTTON[variant],
        className,
      )}
    >
      <span>{label}</span>
      <span className={cn("flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110", CIRCLE[variant])}>
        <ChevronRight aria-hidden="true" className="relative left-px h-4 w-4" />
      </span>
    </Link>
  );
}
