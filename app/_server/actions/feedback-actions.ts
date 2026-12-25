"use server";

import { revalidatePath } from "next/cache";
import { deleteFeedback, dismissFeedbackRequest, saveFeedback } from "@/app/_server/feedback";
import { requireSession } from "@/app/_server/session";

export const saveFeedbackAction = async (input: FeedbackInput): Promise<Result<{ created: boolean }>> => {
  const session = await requireSession();
  const result = await saveFeedback({ id: session.user.id, email: session.user.email }, input);
  if (result.ok) revalidatePath("/dashboard");
  return result;
};

export const deleteFeedbackAction = async (): Promise<Result<{ removed: true }>> => {
  const session = await requireSession();
  const result = await deleteFeedback(session.user.id);
  if (result.ok) revalidatePath("/", "layout");
  return result;
};

export const dismissFeedbackRequestAction = async (): Promise<Result<{ dismissed: true }>> => {
  const session = await requireSession();
  const result = await dismissFeedbackRequest(session.user.id);
  if (result.ok) revalidatePath("/dashboard");
  return result;
};
