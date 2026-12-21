import { cn } from "@/app/_lib/utils";

const WAVEFORM = [0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.55, 0.8, 0.4, 0.7, 0.95, 0.45, 0.65, 0.3];

const SURFACE =
  "absolute inset-0 flex items-center justify-center bg-[radial-gradient(120%_95%_at_28%_12%,#fafafa_0%,#d4d4d4_45%,#737373_100%)] text-neutral-900 grayscale";

export function CardArt({ art, className }: { art: CardArtKind; className?: string }) {
  if (art.type === "glyph") {
    return (
      <div className={cn(SURFACE, className)}>
        <span lang={art.lang} className="font-script text-5xl font-semibold tracking-tight drop-shadow-[0_14px_18px_rgba(0,0,0,0.35)]">
          {art.text}
        </span>
      </div>
    );
  }
  if (art.type === "waveform") {
    return (
      <div className={cn(SURFACE, "gap-2", className)}>
        {WAVEFORM.map((height, index) => (
          <span key={index} className="w-2.5 rounded-full bg-neutral-900 shadow-[0_12px_16px_rgba(0,0,0,0.3)]" style={{ height: `${height * 45}%` }} />
        ))}
      </div>
    );
  }
  const Icon = art.icon;
  return (
    <div className={cn(SURFACE, className)}>
      <Icon aria-hidden="true" strokeWidth={1.25} className="size-24 drop-shadow-[0_18px_22px_rgba(0,0,0,0.4)]" />
    </div>
  );
}
