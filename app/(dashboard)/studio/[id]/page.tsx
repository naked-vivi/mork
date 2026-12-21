import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { ScriptEditor } from "@/app/_components/studio/script-editor";
import { pluralize } from "@/app/_lib/format";
import { getOwnedLesson } from "@/app/_server/lessons";
import { requireSession } from "@/app/_server/session";

export const metadata: Metadata = { title: "Studio" };

export default async function LessonStudioPage({ params }: PageProps<"/studio/[id]">) {
  const [{ id }, session] = await Promise.all([params, requireSession()]);
  const lesson = await getOwnedLesson(session.user.id, id);
  if (!lesson.ok) notFound();
  const { title, language, speakers, lines } = lesson.data;
  return (
    <>
      <PageHeader title={title} description={`${pluralize(lines.length, "line")} between ${speakers[0].name} and ${speakers[1].name}.`} />
      <ScriptEditor lessonId={lesson.data.id} initialScript={{ title, language, speakers, lines }} />
    </>
  );
}
