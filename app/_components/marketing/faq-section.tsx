import { FaqList } from "@/app/_components/marketing/faq-list";
import { PillLink } from "@/app/_components/marketing/pill-link";
import { Reveal } from "@/app/_components/marketing/reveal";
import { FAQ } from "@/app/_constants/landing";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="rounded-4xl bg-foreground px-6 py-16 md:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal y={20} amount={0.5} className="mb-12 text-center md:mb-16">
          <h2 id="faq-title" className="text-3xl font-medium tracking-tight text-background md:text-4xl lg:text-5xl">
            {FAQ.title}
          </h2>
        </Reveal>
        <Reveal className="rounded-2xl bg-background px-6 py-2 md:px-10">
          <FaqList items={FAQ.items} />
        </Reveal>
        <Reveal y={20} amount={0.5} delay={0.2} className="mt-12 text-center">
          <p className="mb-6 text-base text-background/60">{FAQ.helpText}</p>
          <PillLink href={FAQ.helpCta.href} label={FAQ.helpCta.label} variant="background" fullWidthOnMobile={false} />
        </Reveal>
      </div>
    </section>
  );
}
