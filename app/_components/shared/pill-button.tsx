import { pillClassName } from "@/app/_lib/pill";

type PillButtonProps = {
  label: string;
  variant: PillVariant;
  icon?: React.ReactNode;
  type?: "button" | "submit";
  size?: PillSize;
  disabled?: boolean;
  busy?: boolean;
  title?: string;
  className?: string;
  onClick?: () => void;
};

export function PillButton({ label, variant, icon, type = "button", size = "md", disabled = false, busy = false, title, className, onClick }: PillButtonProps) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} aria-busy={busy} title={title} className={pillClassName(variant, size, className)}>
      {icon}
      <span className="truncate">{label}</span>
    </button>
  );
}
