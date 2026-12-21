const MAX_SLUG_BASE_LENGTH = 48;
const FALLBACK_SLUG_BASE = "lesson";

export const slugify = (value: string): string =>
  value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_SLUG_BASE_LENGTH)
    .replace(/-+$/g, "");

export const createLessonSlug = (title: string, suffix: string): string =>
  `${slugify(title) || FALLBACK_SLUG_BASE}-${suffix.toLowerCase()}`;
