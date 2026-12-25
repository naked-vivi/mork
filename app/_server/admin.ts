import "server-only";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ADMIN_ROLE } from "@/app/_constants/review";
import { getDb } from "@/app/_server/db";
import { requireSession } from "@/app/_server/session";

export const isAdmin = cache(async (userId: string): Promise<boolean> => {
  const user = await getDb().user.findUnique({ where: { id: userId }, select: { role: true } });
  return user?.role === ADMIN_ROLE;
});

export const requireAdmin = async () => {
  const session = await requireSession();
  if (!(await isAdmin(session.user.id))) notFound();
  return session;
};
