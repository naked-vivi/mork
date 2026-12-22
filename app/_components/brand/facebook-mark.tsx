import { siFacebook } from "simple-icons";

export function FacebookMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill={`#${siFacebook.hex}`}>
      <path d={siFacebook.path} />
    </svg>
  );
}
