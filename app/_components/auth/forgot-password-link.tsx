"use client";

import Link from "next/link";
import { type Control, useWatch } from "react-hook-form";
import { AUTH } from "@/app/_constants/auth";
import { AUTH_FIELDS } from "@/app/_constants/auth-page";
import { authStepHref } from "@/app/_lib/redirect";
import { parseEmailParam } from "@/app/_lib/schemas/auth";

export function ForgotPasswordLink({ control }: { control: Control<SignInInput> }) {
  const email = parseEmailParam(useWatch({ control, name: "email" }));
  return (
    <Link
      href={email ? authStepHref(AUTH.forgotPasswordPath, email) : AUTH.forgotPasswordPath}
      className="rounded-sm text-sm text-foreground/55 underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {AUTH_FIELDS.forgotPassword}
    </Link>
  );
}
