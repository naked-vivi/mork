"use server";

import { revalidatePath } from "next/cache";
import { deleteLesson, saveLessonDraft } from "@/app/_server/lessons";
import { requireSession } from "@/app/_server/session";

export const saveLessonAction = async (input: LessonScriptInput, lessonId?: string): Promise<Result<{ id: string }>> => {
  const session = await requireSession();
  const result = await saveLessonDraft(session.user.id, input, lessonId);
  if (result.ok) revalidatePath("/dashboard");
  return result;
};

export const deleteLessonAction = async (lessonId: string): Promise<Result<{ audioRemoved: boolean }>> => {
  const session = await requireSession();
  const result = await deleteLesson(session.user.id, lessonId);
  if (result.ok) revalidatePath("/dashboard");
  return result;
};
