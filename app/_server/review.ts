import "server-only";
import { REVIEW_ERRORS } from "@/app/_constants/review";
import { getDb } from "@/app/_server/db";

const notFound = { ok: false, error: { code: "NOT_FOUND", message: REVIEW_ERRORS.notFound } } as const;

export const listFeedbackForReview = async (): Promise<{ pending: readonly ReviewItem[]; published: readonly ReviewItem[] }> => {
  const rows = await getDb().testimonial.findMany({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      quote: true,
      lang: true,
      rating: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
      publishedAt: true,
      user: { select: { email: true } },
    },
  });
  const items = rows.map(({ user, ...row }) => ({ ...row, email: user?.email ?? null }));
  return { pending: items.filter((item) => !item.publishedAt), published: items.filter((item) => item.publishedAt) };
};

export const countPendingFeedback = async (): Promise<number> => getDb().testimonial.count({ where: { publishedAt: null } });

export const setFeedbackPublished = async (id: string, published: boolean): Promise<Result<{ published: boolean }>> => {
  const { count } = await getDb().testimonial.updateMany({ where: { id }, data: { publishedAt: published ? new Date() : null } });
  return count === 1 ? { ok: true, data: { published } } : notFound;
};

export const deleteFeedbackById = async (id: string): Promise<Result<{ removed: true }>> => {
  const { count } = await getDb().testimonial.deleteMany({ where: { id } });
  return count === 1 ? { ok: true, data: { removed: true } } : notFound;
};
