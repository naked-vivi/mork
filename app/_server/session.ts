import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { AUTH } from "@/app/_constants/auth";
import { getAuth } from "@/app/_server/auth";

export const getSession = cache(async () => {
  const requestHeaders = await headers();
  return getAuth().api.getSession({ headers: requestHeaders });
});

export const requireSession = async () => {
  const session = await getSession();
  if (!session) redirect(AUTH.loginPath);
  return session;
};
