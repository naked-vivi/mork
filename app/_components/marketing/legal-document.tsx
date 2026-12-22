import { PageIntro } from "@/app/_components/marketing/page-intro";
import { Reveal } from "@/app/_components/marketing/reveal";

export function LegalDocument({ content }: { content: LegalDocumentContent }) {
  return (
    <article className="bg-background px-6 pt-40 pb-24 md:pb-32">
      <div className="mx-auto max-w-3xl">
        <PageIntro eyebrow={`Last updated ${content.updated}`} title={content.title} description={content.intro} />
        <div className="mt-16 flex flex-col gap-4">
          {content.sections.map((section) => (
            <Reveal key={section.heading} y={20} amount={0.3} className="rounded-2xl bg-muted p-6 md:p-8">
              <h2 className="mb-3 text-xl font-medium tracking-tight md:text-2xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          ))}
        </div>
        <a
          href={content.contactHref}
          target="_blank"
          rel="noreferrer"
          className="mt-12 inline-block text-base font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          {content.contactLabel}
        </a>
      </div>
    </article>
  );
}
