import { ArrowLeft, ArrowRight } from "lucide-react";

type CarouselArrowProps = {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
};

export function CarouselArrow({ direction, disabled, onClick }: CarouselArrowProps) {
  const Icon = direction === "left" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Previous card" : "Next card"}
      className="cursor-pointer rounded-md bg-brand p-3 text-black transition-all duration-200 outline-none hover:scale-110 hover:bg-brand/80 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
    >
      <Icon aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}
