import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonAudioPanel } from "@/app/_components/lesson/lesson-audio-panel";
import { LessonScriptView } from "@/app/_components/lesson/lesson-script-view";
import { VocabularyList } from "@/app/_components/lesson/vocabulary-list";
import { DotSeparated } from "@/app/_components/shared/dot-separated";
import { DotText } from "@/app/_components/shared/dot-text";
import { SpeakerDot } from "@/app/_components/shared/speaker-dot";
import { DEMO_LESSON, DEMO_LESSON_SLUG } from "@/app/_constants/demo-lesson";
import { SEO } from "@/app/_constants/seo";
import { SHARE_LESSON } from "@/app/_constants/sharing";
import { languageLabel } from "@/app/_lib/labels";
import { studentLessonPath } from "@/app/_lib/lesson-links";
import { getPublicLesson } from "@/app/_server/lessons";

const loadLesson = async (slug: string): Promise<PublicLesson | null> =>
  slug === DEMO_LESSON_SLUG ? DEMO_LESSON : getPublicLesson(slug);

export async function generateMetadata({ params }: PageProps<"/s/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = await loadLesson(slug);
  if (!lesson) return { title: "Lesson not found", robots: SEO.noIndex };
  return {
    title: lesson.title,
    description: lesson.summary || SHARE_LESSON.pageDescription(languageLabel(lesson.language)),
    alternates: { canonical: studentLessonPath(slug) },
    ...(slug === DEMO_LESSON_SLUG ? {} : { robots: SEO.noIndex }),
  };
}

export default async function PublicLessonPage({ params }: PageProps<"/s/[slug]">) {
  const lesson = await loadLesson((await params).slug);
  if (!lesson) notFound();
  return (
    <>
      <header className="flex flex-col gap-4">
        <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
          <DotSeparated items={lesson.level ? [languageLabel(lesson.language), lesson.level] : [languageLabel(lesson.language)]} />
        </p>
        <h1 className="font-script text-3xl font-medium tracking-[-0.02em] text-balance sm:text-4xl">
          <DotText text={lesson.title} />
        </h1>
        {lesson.summary ? <p className="max-w-2xl leading-relaxed text-muted-foreground">{lesson.summary}</p> : null}
        <ul className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {lesson.speakers.map((speaker) => (
            <li key={speaker.key} className="flex items-center gap-2">
              <SpeakerDot speaker={speaker.key} />
              <span className="text-foreground">{speaker.name}</span>
              <span>voiced by {speaker.voice}</span>
            </li>
          ))}
        </ul>
      </header>
      <LessonAudioPanel lesson={lesson} />
      <LessonScriptView lesson={lesson} />
      <VocabularyList vocabulary={lesson.vocabulary} language={lesson.language} />
    </>
  );
}
