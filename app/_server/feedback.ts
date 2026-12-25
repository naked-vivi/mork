import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { FEEDBACK_ERRORS, FEEDBACK_PROMPT } from "@/app/_constants/feedback";
import { MS_PER_DAY } from "@/app/_constants/time";
import { feedbackSchema } from "@/app/_lib/schemas/feedback";
import { getDb } from "@/app/_server/db";
import { sendFeedbackReviewEmail } from "@/app/_server/email";

const runInBackground = (task: Promise<unknown>): void => getCloudflareContext().ctx.waitUntil(task);

const firstIssue = (issues: readonly { message: string }[]) => issues[0]?.message ?? "Check your feedback.";

export const getOwnFeedback = async (userId: string): Promise<OwnFeedback | null> => {
  const row = await getDb().testimonial.findUnique({
    where: { userId },
    select: { rating: true, quote: true, name: true, role: true, lang: true, publishedAt: true },
  });
  if (!row) return null;
  return { rating: row.rating ?? 0, quote: row.quote, name: row.name, role: row.role, lang: row.lang, status: row.publishedAt ? "published" : "pending" };
};

export const saveFeedback = async (user: { id: string; email: string }, input: FeedbackInput): Promise<Result<{ created: boolean }>> => {
  const parsed = feedbackSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: { code: "BAD_INPUT", message: firstIssue(parsed.error.issues) } };
  const { rating, quote, name, role, lang } = parsed.data;
  const fields = { rating, quote, name, role, lang };
  const db = getDb();
  const existed = Boolean(await db.testimonial.findUnique({ where: { userId: user.id }, select: { id: true } }));
  const row = await db.testimonial.upsert({
    where: { userId: user.id },
    create: { userId: user.id, ...fields, publishedAt: null },
    update: { ...fields, publishedAt: null },
    select: { id: true },
  });
  runInBackground(sendFeedbackReviewEmail({ id: row.id, email: user.email, ...fields }));
  return { ok: true, data: { created: !existed } };
};

export const deleteFeedback = async (userId: string): Promise<Result<{ removed: true }>> => {
  const { count } = await getDb().testimonial.deleteMany({ where: { userId } });
  return count > 0 ? { ok: true, data: { removed: true } } : { ok: false, error: { code: "NOT_FOUND", message: FEEDBACK_ERRORS.notFound } };
};

export const shouldAskForFeedback = async (userId: string, now: Date = new Date()): Promise<boolean> => {
  const db = getDb();
  const [feedback, completed, settings] = await Promise.all([
    db.testimonial.findUnique({ where: { userId }, select: { id: true } }),
    db.generationJob.count({ where: { userId, status: "COMPLETED" } }),
    db.userSettings.findUnique({ where: { userId }, select: { feedbackPromptDismissedAt: true } }),
  ]);
  const dismissedAt = settings?.feedbackPromptDismissedAt;
  const snoozed = dismissedAt ? now.getTime() - dismissedAt.getTime() < FEEDBACK_PROMPT.snoozeDays * MS_PER_DAY : false;
  return !feedback && completed >= FEEDBACK_PROMPT.minCompletedGenerations && !snoozed;
};

export const dismissFeedbackRequest = async (userId: string): Promise<Result<{ dismissed: true }>> => {
  const now = new Date();
  await getDb().userSettings.upsert({ where: { userId }, create: { userId, feedbackPromptDismissedAt: now }, update: { feedbackPromptDismissedAt: now } });
  return { ok: true, data: { dismissed: true } };
};
