import { FeatureCard } from "@/app/_components/marketing/feature-card";
import { PillLink } from "@/app/_components/marketing/pill-link";
import { Reveal } from "@/app/_components/marketing/reveal";
import { FEATURES } from "@/app/_constants/landing";

export function FeaturesSection() {
  return (
    <section aria-labelledby="features-title" className="bg-background px-6 py-16 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        <Reveal x={-30} y={0} amount={0} className="lg:sticky lg:top-60 lg:w-96 lg:shrink-0">
          <h2 id="features-title" className="mb-4 text-2xl font-medium tracking-tight md:mb-6 md:text-3xl lg:text-4xl">
            {FEATURES.title}
          </h2>
          <p className="mb-6 max-w-sm text-base text-muted-foreground md:mb-8 md:text-lg">{FEATURES.description}</p>
          <PillLink href={FEATURES.cta.href} label={FEATURES.cta.label} variant="foreground" />
        </Reveal>
        <div className="flex min-w-0 flex-1 flex-col gap-6 md:gap-32">
          {FEATURES.items.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
