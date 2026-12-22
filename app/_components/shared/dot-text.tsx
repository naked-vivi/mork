import { Fragment } from "react";
import { DotSeparator } from "@/app/_components/shared/dot-separator";
import { splitOnTextDots } from "@/app/_lib/text-dots";

export function DotText({ text }: { text: string }) {
  return splitOnTextDots(text).map((part, index) => (
    <Fragment key={index}>
      {index > 0 ? (
        <>
          {" "}
          <DotSeparator />{" "}
        </>
      ) : null}
      {part}
    </Fragment>
  ));
}
