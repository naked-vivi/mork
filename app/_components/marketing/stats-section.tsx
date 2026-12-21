import { CountUp } from "@/app/_components/marketing/count-up";
import { Reveal } from "@/app/_components/marketing/reveal";
import { STATS } from "@/app/_constants/landing";

export function StatsSection() {
  return (
    <section aria-labelledby="stats-title" className="bg-background px-6 py-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal y={20} amount={0.5} className="mb-12 text-center md:mb-20">
          <h2 id="stats-title" className="text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">
            {STATS.title}
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {STATS.items.map((stat, index) => (
            <Reveal key={stat.label} amount={0.5} delay={0.1 * index} className="text-center">
              <div className="text-5xl font-medium tracking-tight text-foreground md:text-6xl lg:text-7xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-base text-muted-foreground md:text-lg">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
