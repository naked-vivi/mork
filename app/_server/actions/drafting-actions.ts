"use server";

import { draftLesson, fillLineNotes } from "@/app/_server/drafting";
import { requireSession } from "@/app/_server/session";

export const draftLessonAction = async (input: DraftRequestInput): Promise<Result<{ draft: LessonDraft; quota: DraftQuota }>> => {
  const session = await requireSession();
  return draftLesson(session.user.id, input);
};

export const fillLineNotesAction = async (input: FillRequestInput): Promise<Result<{ fill: LineNotesFill; quota: DraftQuota }>> => {
  const session = await requireSession();
  return fillLineNotes(session.user.id, input);
};
