"use client";

import { TbMessageHeart } from "react-icons/tb";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Button } from "@/app/_components/ui/button";
import { FEEDBACK_PATH, FEEDBACK_REQUEST } from "@/app/_constants/feedback";
import { notifyError } from "@/app/_lib/notify";
import { dismissFeedbackRequestAction } from "@/app/_server/actions/feedback-actions";

export function FeedbackRequestCard() {
  const [hidden, setHidden] = useState(false);
  const [isPending, startTransition] = useTransition();
  const dismiss = () =>
    startTransition(async () => {
      const result = await dismissFeedbackRequestAction();
      if (!result.ok) {
        notifyError(result.error.message);
        return;
      }
      setHidden(true);
    });
  if (hidden) return null;
  return (
    <section aria-labelledby="feedback-request-title" className="flex flex-col gap-4 rounded-2xl border bg-surface p-4 sm:flex-row sm:items-center sm:p-5">
      <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-md bg-brand text-brand-foreground">
        <TbMessageHeart className="size-5" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 id="feedback-request-title" className="text-sm font-medium">
          {FEEDBACK_REQUEST.title}
        </h2>
        <p className="text-sm text-muted-foreground">{FEEDBACK_REQUEST.body}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button asChild variant="brand">
          <Link href={FEEDBACK_PATH}>{FEEDBACK_REQUEST.action}</Link>
        </Button>
        <Button type="button" variant="ghost" disabled={isPending} onClick={dismiss}>
          {FEEDBACK_REQUEST.dismiss}
        </Button>
      </div>
    </section>
  );
}
