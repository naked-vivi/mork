import { Reveal } from "@/app/_components/marketing/reveal";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

export function PageIntro({ eyebrow, title, description, className }: PageIntroProps) {
  return (
    <Reveal y={20} amount={0} className={className}>
      <p className="text-sm text-muted-foreground">{eyebrow}</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tighter md:text-6xl">{title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{description}</p>
    </Reveal>
  );
}
