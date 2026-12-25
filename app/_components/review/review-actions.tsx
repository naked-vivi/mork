"use client";

import { TbEye, TbEyeOff, TbTrash } from "react-icons/tb";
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
import { REVIEW_COPY } from "@/app/_constants/review";
import { notifyError, notifySuccess } from "@/app/_lib/notify";
import { deleteFeedbackByIdAction, setFeedbackPublishedAction } from "@/app/_server/actions/review-actions";

export function ReviewActions({ id, published }: { id: string; published: boolean }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const run = (task: () => Promise<Result<unknown>>, success: string) =>
    startTransition(async () => {
      const result = await task();
      if (!result.ok) {
        notifyError(result.error.message);
        return;
      }
      notifySuccess(success);
      router.refresh();
    });
  return (
    <div className="flex flex-wrap gap-2">
      {published ? (
        <Button type="button" variant="outline" disabled={isPending} onClick={() => run(() => setFeedbackPublishedAction(id, false), REVIEW_COPY.unpublished)}>
          <TbEyeOff data-icon="inline-start" />
          {REVIEW_COPY.unpublish}
        </Button>
      ) : (
        <Button type="button" variant="brand" disabled={isPending} onClick={() => run(() => setFeedbackPublishedAction(id, true), REVIEW_COPY.published)}>
          <TbEye data-icon="inline-start" />
          {REVIEW_COPY.publish}
        </Button>
      )}
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button type="button" variant="ghost" disabled={isPending}>
            <TbTrash data-icon="inline-start" />
            {REVIEW_COPY.remove}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{REVIEW_COPY.removeTitle}</AlertDialogTitle>
            <AlertDialogDescription>{REVIEW_COPY.removeBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{REVIEW_COPY.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => run(() => deleteFeedbackByIdAction(id), REVIEW_COPY.removed)}>
              {REVIEW_COPY.removeConfirm}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
