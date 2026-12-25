"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { REVIEW_PATH } from "@/app/_constants/review";
import { requireAdmin } from "@/app/_server/admin";
import { deleteFeedbackById, setFeedbackPublished } from "@/app/_server/review";

const idSchema = z.string().min(1);

const refresh = () => {
  revalidatePath("/");
  revalidatePath(REVIEW_PATH);
};

export const setFeedbackPublishedAction = async (id: string, published: boolean): Promise<Result<{ published: boolean }>> => {
  await requireAdmin();
  const parsed = idSchema.safeParse(id);
  if (!parsed.success) return { ok: false, error: { code: "BAD_INPUT", message: "Pick a piece of feedback." } };
  const result = await setFeedbackPublished(parsed.data, published === true);
  if (result.ok) refresh();
  return result;
};

export const deleteFeedbackByIdAction = async (id: string): Promise<Result<{ removed: true }>> => {
  await requireAdmin();
  const parsed = idSchema.safeParse(id);
  if (!parsed.success) return { ok: false, error: { code: "BAD_INPUT", message: "Pick a piece of feedback." } };
  const result = await deleteFeedbackById(parsed.data);
  if (result.ok) refresh();
  return result;
};
