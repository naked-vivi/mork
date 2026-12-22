import { cn } from "cn";
import { Fragment } from "react";
import { DotSeparator } from "@/app/_components/shared/dot-separator";

type DotSeparatedProps = {
  items: readonly React.ReactNode[];
  className?: string;
};

export function DotSeparated({ items, className }: DotSeparatedProps) {
  return (
    <span className={cn("inline-flex flex-wrap items-center gap-x-2", className)}>
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 ? <DotSeparator /> : null}
          <span>{item}</span>
        </Fragment>
      ))}
    </span>
  );
}
