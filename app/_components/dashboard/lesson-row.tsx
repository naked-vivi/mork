import Link from "next/link";
import { DeleteLessonButton } from "@/app/_components/dashboard/delete-lesson-button";
import { JobStatusBadge } from "@/app/_components/dashboard/job-status-badge";
import { DotSeparated } from "@/app/_components/shared/dot-separated";
import { DotText } from "@/app/_components/shared/dot-text";
import { SHARE_LESSON } from "@/app/_constants/sharing";
import { formatDuration, formatShortDate, pluralize } from "@/app/_lib/format";
import { languageLabel } from "@/app/_lib/labels";

export function LessonRow({ lesson }: { lesson: LessonListItem }) {
  return (
    <li className="flex items-center gap-4 px-4 py-4 transition-colors duration-150 hover:bg-muted/40 sm:px-5">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Link href={`/studio/${lesson.id}`} className="truncate font-script font-medium underline-offset-4 hover:underline">
          <DotText text={lesson.title} />
        </Link>
        <DotSeparated
          className="text-xs text-muted-foreground"
          items={[
            languageLabel(lesson.language),
            pluralize(lesson.lineCount, "line"),
            <span key="duration" className="font-mono">
              {lesson.durationSeconds === null ? "No audio yet" : formatDuration(lesson.durationSeconds)}
            </span>,
            ...(lesson.isPublic ? [SHARE_LESSON.libraryBadge] : []),
          ]}
        />
      </div>
      <JobStatusBadge status={lesson.status} />
      <time dateTime={lesson.updatedAt.toISOString()} className="hidden w-24 text-right text-xs text-muted-foreground sm:block">
        {formatShortDate(lesson.updatedAt)}
      </time>
      <DeleteLessonButton lessonId={lesson.id} title={lesson.title} />
    </li>
  );
}
