"use client";

import { TbTrash } from "react-icons/tb";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/app/_components/ui/alert-dialog";
import { Button } from "@/app/_components/ui/button";
import { FEEDBACK_COPY } from "@/app/_constants/feedback";
import { notifyError, notifySuccess } from "@/app/_lib/notify";
import { deleteFeedbackAction } from "@/app/_server/actions/feedback-actions";

export function RemoveFeedbackButton({ onRemoved }: { onRemoved: () => void }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const remove = () =>
    startTransition(async () => {
      const result = await deleteFeedbackAction();
      if (!result.ok) {
        notifyError(result.error.message);
        return;
      }
      notifySuccess(FEEDBACK_COPY.removed);
      onRemoved();
      router.refresh();
    });
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="ghost" disabled={isPending}>
          <TbTrash data-icon="inline-start" />
          {FEEDBACK_COPY.remove}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{FEEDBACK_COPY.removeTitle}</AlertDialogTitle>
          <AlertDialogDescription>{FEEDBACK_COPY.removeBody}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{FEEDBACK_COPY.cancel}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={remove}>
            {FEEDBACK_COPY.removeConfirm}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
