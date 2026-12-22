import "server-only";
import { connection } from "next/server";
import { TESTIMONIALS } from "@/app/_constants/landing";
import { getDb } from "@/app/_server/db";

const validRating = (rating: number | null): number | null =>
  rating !== null && Number.isInteger(rating) && rating >= 1 && rating <= TESTIMONIALS.maxRating ? rating : null;

export const listPublishedTestimonials = async (): Promise<readonly TestimonialItem[]> => {
  await connection();
  try {
    const rows = await getDb().testimonial.findMany({
      where: { publishedAt: { not: null } },
      orderBy: { publishedAt: "asc" },
      take: TESTIMONIALS.maxShown,
      select: { id: true, name: true, role: true, quote: true, lang: true, rating: true },
    });
    return rows.map((row) => ({ ...row, rating: validRating(row.rating) }));
  } catch (error) {
    console.error("[mork] could not load testimonials", error);
    return [];
  }
};
