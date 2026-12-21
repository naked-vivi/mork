import { Fragment } from "react";
import { BlurLetter } from "@/app/_components/marketing/blur-letter";
import { splitHeading } from "@/app/_lib/wheel";

export function BlurInHeading({ text, className }: { text: string; className?: string }) {
  return (
    <h1 aria-label={text} className={className}>
      {splitHeading(text).map(({ word, start }, wordIndex) => (
        <Fragment key={`${word}-${start}`}>
          {wordIndex > 0 ? <BlurLetter char=" " index={start - 1} /> : null}
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {word.split("").map((char, charIndex) => (
              <BlurLetter key={charIndex} char={char} index={start + charIndex} />
            ))}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
