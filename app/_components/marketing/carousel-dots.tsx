import { cn } from "cn";

type CarouselDotsProps = {
  count: number;
  active: number;
  label: string;
  onSelect: (index: number) => void;
};

export function CarouselDots({ count, active, label, onSelect }: CarouselDotsProps) {
  return (
    <div className="flex items-center">
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onSelect(index)}
          aria-label={`${label} ${index + 1}`}
          aria-current={index === active ? "true" : undefined}
          className="flex size-6 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className={cn("block h-1.5 rounded-full transition-all duration-300 ease-out", index === active ? "w-5 bg-foreground" : "w-1.5 bg-foreground/25")} />
        </button>
      ))}
    </div>
  );
}
