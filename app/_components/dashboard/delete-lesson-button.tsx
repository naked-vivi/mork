"use client";

import { TbTrash } from "react-icons/tb";
import { useTransition } from "react";
import { DotText } from "@/app/_components/shared/dot-text";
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
import { deleteLessonAction } from "@/app/_server/actions/lesson-actions";
import { notifyError, notifySuccess } from "@/app/_lib/notify";

export function DeleteLessonButton({ lessonId, title }: { lessonId: string; title: string }) {
  const [isPending, startTransition] = useTransition();
  const confirmDelete = () =>
    startTransition(async () => {
      const result = await deleteLessonAction(lessonId);
      if (!result.ok) {
        notifyError(result.error.message);
        return;
      }
      notifySuccess(result.data.audioRemoved ? "Lesson and its audio deleted." : "Lesson deleted. Its audio will be cleaned up later.");
    });
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Delete ${title}`} disabled={isPending}>
          <TbTrash />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this lesson?</AlertDialogTitle>
          <AlertDialogDescription>
            &ldquo;
            <DotText text={title} />
            &rdquo; and every audio file generated for it will be removed. Students with the link will no longer be able to open it.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep lesson</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={confirmDelete}>
            Delete lesson
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
