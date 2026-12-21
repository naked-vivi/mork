import { Reveal } from "@/app/_components/marketing/reveal";
import { StepCard } from "@/app/_components/marketing/step-card";
import { STEPS } from "@/app/_constants/landing";

export function StepsSection() {
  return (
    <section id="how-it-works" aria-labelledby="steps-title" className="bg-background px-6 py-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal y={20} amount={0.5} className="mb-8 text-center md:mb-16">
          <h2 id="steps-title" className="text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">
            {STEPS.title}
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {STEPS.items.map((step, index) => (
            <StepCard key={step.title} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
