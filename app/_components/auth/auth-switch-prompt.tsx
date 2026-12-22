import Link from "next/link";
import { textLinkClassName } from "@/app/_lib/text-link";

type AuthSwitchPromptProps = {
  prompt: string;
  label: string;
} & ({ href: string; onClick?: never } | { onClick: () => void; href?: never });

export function AuthSwitchPrompt({ prompt, label, href, onClick }: AuthSwitchPromptProps) {
  return (
    <p className="mt-6 text-center text-sm text-foreground/55">
      {prompt}{" "}
      {href ? (
        <Link href={href} className={textLinkClassName}>
          {label}
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={textLinkClassName}>
          {label}
        </button>
      )}
    </p>
  );
}
