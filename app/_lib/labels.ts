import { JOB_STATUS_LABELS } from "@/app/_constants/generation";
import { LESSON_LANGUAGES } from "@/app/_constants/languages";

export const languageLabel = (code: string): string => LESSON_LANGUAGES.find((language) => language.code === code)?.label ?? code;

export const speakerNameOf = (speakers: readonly { key: SpeakerKey; name: string }[], key: SpeakerKey): string =>
  speakers.find((speaker) => speaker.key === key)?.name ?? key;

export const jobStatusLabel = (status: GenerationJobStatus | null): string => (status ? JOB_STATUS_LABELS[status] : "Draft");

export const isExternalHref = (href: string): boolean => /^https?:\/\//.test(href);

export const initialsOf = (name: string): string =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

export const joinNames = (names: readonly string[]): string =>
  names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
