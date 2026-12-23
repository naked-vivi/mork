import { TbLoader2 } from "react-icons/tb";
import { PillButton } from "@/app/_components/shared/pill-button";

type AuthSubmitButtonProps = {
  label: string;
  pendingLabel: string;
  pending: boolean;
  disabled?: boolean;
};

export function AuthSubmitButton({ label, pendingLabel, pending, disabled = false }: AuthSubmitButtonProps) {
  return (
    <PillButton
      type="submit"
      variant="brand"
      label={pending ? pendingLabel : label}
      disabled={pending || disabled}
      busy={pending}
      className="mt-8 w-full"
      icon={pending ? <TbLoader2 aria-hidden="true" className="size-4 animate-spin" /> : undefined}
    />
  );
}
