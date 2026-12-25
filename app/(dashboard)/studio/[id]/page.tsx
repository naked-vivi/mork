import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { ScriptEditor } from "@/app/_components/studio/script-editor";
import { ShareLessonButton } from "@/app/_components/studio/share-lesson-button";
import { pluralize } from "@/app/_lib/format";
import { joinNames } from "@/app/_lib/labels";
import { getDraftQuota } from "@/app/_server/drafting";
import { getOwnedLesson, lessonAudioOf } from "@/app/_server/lessons";
import { requireSession } from "@/app/_server/session";

export const metadata: Metadata = { title: "Studio" };

export default async function LessonStudioPage({ params }: PageProps<"/studio/[id]">) {
  const [{ id }, session] = await Promise.all([params, requireSession()]);
  const [lesson, draftQuota] = await Promise.all([getOwnedLesson(session.user.id, id), getDraftQuota(session.user.id)]);
  if (!lesson.ok) notFound();
  const { title, language, speakers, lines, level, summary, vocabulary } = lesson.data;
  return (
    <>
      <PageHeader
        title={title}
        description={`${pluralize(lines.length, "line")} ${speakers.length > 1 ? "between" : "by"} ${joinNames(speakers.map((speaker) => speaker.name))}.`}
        actions={<ShareLessonButton lessonId={lesson.data.id} slug={lesson.data.slug} initialShared={lesson.data.isPublic} hasAudio={Boolean(lesson.data.audioKey)} />}
      />
      <ScriptEditor
        lessonId={lesson.data.id}
        slug={lesson.data.slug}
        initialScript={{ title, language, speakers, lines, level, summary, vocabulary }}
        initialAudio={lessonAudioOf(lesson.data)}
        draftQuota={draftQuota}
      />
    </>
  );
}
