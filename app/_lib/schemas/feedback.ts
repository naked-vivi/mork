import { z } from "zod";
import { FEEDBACK_ERRORS, FEEDBACK_LIMITS } from "@/app/_constants/feedback";
import { LESSON_LANGUAGES } from "@/app/_constants/languages";

const languageCodes = LESSON_LANGUAGES.map((language) => language.code) as [string, ...string[]];

export const feedbackSchema = z.object({
  rating: z.number({ error: FEEDBACK_ERRORS.rating }).int().min(1, FEEDBACK_ERRORS.rating).max(FEEDBACK_LIMITS.maxRating, FEEDBACK_ERRORS.rating),
  quote: z.string().trim().min(FEEDBACK_LIMITS.minQuote, FEEDBACK_ERRORS.quoteShort).max(FEEDBACK_LIMITS.maxQuote, FEEDBACK_ERRORS.quoteLong),
  name: z.string().trim().min(1, FEEDBACK_ERRORS.name).max(FEEDBACK_LIMITS.maxName),
  role: z.string().trim().min(1, FEEDBACK_ERRORS.role).max(FEEDBACK_LIMITS.maxRole),
  lang: z.enum(languageCodes),
  consent: z.boolean().refine((value) => value, FEEDBACK_ERRORS.consent),
});
