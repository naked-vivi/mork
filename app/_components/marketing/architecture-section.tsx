import { ArchitectureDiagram } from "@/app/_components/architecture/architecture-diagram";
import { Reveal } from "@/app/_components/marketing/reveal";
import { ARCHITECTURE } from "@/app/_constants/landing";

export function ArchitectureSection() {
  return (
    <section id="architecture" aria-labelledby="architecture-title" className="bg-background px-6 py-16 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal y={20} amount={0} className="mb-12 text-center md:mb-16">
          <h2 id="architecture-title" className="mb-4 text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">
            {ARCHITECTURE.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{ARCHITECTURE.description}</p>
        </Reveal>
        <Reveal className="rounded-2xl bg-muted p-2">
          <div className="overflow-hidden rounded-xl">
            <ArchitectureDiagram />
          </div>
        </Reveal>
        <Reveal y={20} amount={0} delay={0.2} className="mt-8 text-center">
          <a
            href={ARCHITECTURE.sourceHref}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Open the Excalidraw source
          </a>
        </Reveal>
      </div>
    </section>
  );
}
