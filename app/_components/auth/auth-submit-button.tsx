import { Loader2 } from "lucide-react";
import { PillButton } from "@/app/_components/shared/pill-button";

type AuthSubmitButtonProps = {
  label: string;
  pendingLabel: string;
  pending: boolean;
};

export function AuthSubmitButton({ label, pendingLabel, pending }: AuthSubmitButtonProps) {
  return (
    <PillButton
      type="submit"
      variant="brand"
      label={pending ? pendingLabel : label}
      disabled={pending}
      busy={pending}
      className="mt-8 w-full"
      icon={pending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : undefined}
    />
  );
}
