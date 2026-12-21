import { siGithub } from "simple-icons";

export function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d={siGithub.path} />
    </svg>
  );
}
