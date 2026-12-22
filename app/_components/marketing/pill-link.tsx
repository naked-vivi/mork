import Link from "next/link";
import { isExternalHref } from "@/app/_lib/labels";
import { pillClassName } from "@/app/_lib/pill";
import { cn } from "@/app/_lib/utils";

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
      className={pillClassName(variant, "lg", cn(fullWidthOnMobile && "w-full sm:w-auto", className))}
    >
      {label}
    </Link>
  );
}
