import type { Metadata } from "next";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { ReviewSection } from "@/app/_components/review/review-section";
import { REVIEW_COPY } from "@/app/_constants/review";
import { requireAdmin } from "@/app/_server/admin";
import { listFeedbackForReview } from "@/app/_server/review";

export const metadata: Metadata = { title: REVIEW_COPY.pageTitle };

export default async function ReviewPage() {
  await requireAdmin();
  const { pending, published } = await listFeedbackForReview();
  return (
    <>
      <PageHeader title={REVIEW_COPY.pageTitle} description={REVIEW_COPY.pageDescription} />
      <ReviewSection id="review-pending" title={REVIEW_COPY.pendingTitle} empty={REVIEW_COPY.pendingEmpty} items={pending} />
      <ReviewSection id="review-published" title={REVIEW_COPY.publishedTitle} empty={REVIEW_COPY.publishedEmpty} items={published} />
    </>
  );
}
