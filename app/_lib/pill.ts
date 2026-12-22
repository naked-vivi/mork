import { cn } from "@/app/_lib/utils";

const SURFACE: Readonly<Record<PillVariant, string>> = {
  brand: "bg-brand text-black",
  foreground: "bg-foreground text-background",
  white: "bg-white text-black",
  background: "bg-background text-foreground",
  outline: "bg-background text-foreground inset-ring inset-ring-border",
};

const PADDING: Readonly<Record<PillSize, string>> = {
  lg: "min-h-12 px-6 py-3",
  md: "min-h-11 gap-2 px-5 py-2 text-sm",
};

export const pillClassName = (variant: PillVariant, size: PillSize, className?: string): string =>
  cn(
    "inline-flex min-w-0 cursor-pointer items-center justify-center gap-3 rounded-md font-medium transition-all duration-500 ease-out outline-none hover:rounded-[50px] focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:rounded-md disabled:opacity-60",
    PADDING[size],
    SURFACE[variant],
    className,
  );
