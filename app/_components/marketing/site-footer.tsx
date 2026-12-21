import Link from "next/link";
import { GithubMark } from "@/app/_components/brand/github-mark";
import { PillLink } from "@/app/_components/marketing/pill-link";
import { Reveal } from "@/app/_components/marketing/reveal";
import { FOOTER } from "@/app/_constants/landing";
import { SITE } from "@/app/_constants/site";
import { isExternalHref } from "@/app/_lib/labels";

export function SiteFooter() {
  return (
    <footer className="rounded-tl-4xl rounded-tr-4xl bg-brand px-6 py-16 text-black md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal amount={0.5} duration={0.8} className="max-w-md">
            <p className="text-lg leading-relaxed text-black/80">{FOOTER.statement}</p>
            <PillLink href={FOOTER.cta.href} label={FOOTER.cta.label} variant="whiteRaised" fullWidthOnMobile={false} className="mt-8 pl-4" />
          </Reveal>
          <div className="grid grid-cols-2 gap-8 lg:justify-items-end">
            {FOOTER.groups.map((group) => (
              <Reveal key={group.title} amount={0.5} duration={0.8}>
                <h3 className="mb-4 text-sm font-semibold tracking-wider text-black/50 uppercase">{group.title}</h3>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        {...(isExternalHref(link.href) ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="inline-block text-black/80 transition-all duration-300 hover:translate-x-1 hover:text-black"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="my-16 h-px bg-black/10" />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal amount={0.5} duration={0.8}>
            <p className="text-6xl leading-none font-medium tracking-tight md:text-7xl lg:text-8xl">
              {FOOTER.headline[0]}
              <br />
              {FOOTER.headline[1]}
            </p>
            <p className="mt-8 text-sm text-black/50">
              © {new Date().getFullYear()} {FOOTER.owner}
            </p>
          </Reveal>
          <div className="flex flex-col justify-between gap-8 lg:items-end lg:text-right">
            <Reveal amount={0.5} duration={0.8} className="space-y-6">
              <div>
                <h3 className="mb-1 font-semibold">{FOOTER.place}</h3>
                <p className="text-black/70">
                  {FOOTER.notes.map((note, index) => (
                    <span key={note}>
                      {index > 0 ? <br /> : null}
                      {note}
                    </span>
                  ))}
                </p>
              </div>
              <a
                href={SITE.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block text-lg font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                {FOOTER.sourceLabel}
              </a>
            </Reveal>
            <Reveal amount={0.5} duration={0.8} className="flex items-center gap-4 lg:justify-end">
              <a
                href={SITE.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Mork on GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-black/10 text-black transition-all duration-300 hover:scale-110 hover:bg-black hover:text-brand"
              >
                <GithubMark className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </footer>
  );
}
