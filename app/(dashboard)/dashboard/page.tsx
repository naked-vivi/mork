import { TbPlus, TbWaveSine } from "react-icons/tb";
import type { Metadata } from "next";
import Link from "next/link";
import { FeedbackRequestCard } from "@/app/_components/dashboard/feedback-request-card";
import { LessonRow } from "@/app/_components/dashboard/lesson-row";
import { LessonSearch } from "@/app/_components/dashboard/lesson-search";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { EmptyState } from "@/app/_components/shared/empty-state";
import { Button } from "@/app/_components/ui/button";
import { SITE } from "@/app/_constants/site";
import { pluralize } from "@/app/_lib/format";
import { shouldAskForFeedback } from "@/app/_server/feedback";
import { listLessons } from "@/app/_server/lessons";
import { requireSession } from "@/app/_server/session";

export const metadata: Metadata = { title: "Library" };

export default async function LibraryPage({ searchParams }: PageProps<"/dashboard">) {
  const session = await requireSession();
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const [lessons, askForFeedback] = await Promise.all([listLessons(session.user.id, query), shouldAskForFeedback(session.user.id)]);
  return (
    <>
      <PageHeader
        title="Library"
        description={query ? `${pluralize(lessons.length, "lesson")} matching "${query}"` : "Every dialogue you have drafted or generated."}
        actions={
          <Button asChild variant="brand">
            <Link href={SITE.studioPath}>
              <TbPlus data-icon="inline-start" />
              New dialogue
            </Link>
          </Button>
        }
      />
      {askForFeedback ? <FeedbackRequestCard /> : null}
      <LessonSearch query={query} />
      {lessons.length > 0 ? (
        <ul className="divide-y overflow-hidden rounded-2xl border bg-surface">
          {lessons.map((lesson) => (
            <LessonRow key={lesson.id} lesson={lesson} />
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={TbWaveSine}
          title={query ? "No lessons match that title" : "No lessons yet"}
          description={
            query
              ? "Try a shorter search, or clear it to see every lesson."
              : "Write or paste a dialogue with up to four speakers, choose a voice for each, and it will appear here."
          }
          action={
            <Button asChild variant="outline">
              <Link href={query ? "/dashboard" : SITE.studioPath}>{query ? "Clear search" : "Write your first dialogue"}</Link>
            </Button>
          }
        />
      )}
    </>
  );
}
