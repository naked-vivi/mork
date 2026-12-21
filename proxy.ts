import { getSessionCookie } from "better-auth/cookies";
import { type NextRequest, NextResponse } from "next/server";
import { AUTH } from "@/app/_constants/auth";

export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next();
  const loginUrl = new URL(AUTH.loginPath, request.url);
  loginUrl.searchParams.set(AUTH.redirectParam, `${request.nextUrl.pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/studio/:path*", "/voices/:path*", "/settings/:path*"],
};
