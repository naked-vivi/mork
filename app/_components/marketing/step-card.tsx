import { Reveal } from "@/app/_components/marketing/reveal";

export function StepCard({ step, index }: { step: StepItem; index: number }) {
  const Icon = step.icon;
  return (
    <Reveal amount={0.5} delay={0.1 * index} className="flex min-h-70 flex-col rounded-2xl bg-muted p-6 md:p-8">
      <div className="mb-6 text-foreground">
        <Icon aria-hidden="true" className="h-12 w-12" strokeWidth={1} />
      </div>
      <h3 className="mt-auto mb-3 text-xl font-medium tracking-tight md:text-2xl">{step.title}</h3>
      <p className="text-base leading-relaxed text-muted-foreground">{step.description}</p>
    </Reveal>
  );
}
