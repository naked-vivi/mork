import type { Metadata } from "next";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { FeedbackForm } from "@/app/_components/feedback/feedback-form";
import { FEEDBACK_COPY } from "@/app/_constants/feedback";
import { getOwnFeedback } from "@/app/_server/feedback";
import { requireSession } from "@/app/_server/session";

export const metadata: Metadata = { title: FEEDBACK_COPY.pageTitle };

export default async function FeedbackPage() {
  const session = await requireSession();
  const feedback = await getOwnFeedback(session.user.id);
  return (
    <>
      <PageHeader title={FEEDBACK_COPY.pageTitle} description={FEEDBACK_COPY.pageDescription} />
      <div className="max-w-2xl">
        <FeedbackForm initial={feedback} defaultName={session.user.name} />
      </div>
    </>
  );
}
