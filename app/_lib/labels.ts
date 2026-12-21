import { JOB_STATUS_LABELS } from "@/app/_constants/generation";
import { LESSON_LANGUAGES } from "@/app/_constants/languages";

export const languageLabel = (code: string): string => LESSON_LANGUAGES.find((language) => language.code === code)?.label ?? code;

export const jobStatusLabel = (status: GenerationJobStatus | null): string => (status ? JOB_STATUS_LABELS[status] : "Draft");

export const isExternalHref = (href: string): boolean => /^https?:\/\//.test(href);
