"use client";

import { useState } from "react";
import { AUTH } from "@/app/_constants/auth";
import { OTP_RESEND } from "@/app/_constants/auth-page";
import { useCountdown } from "@/app/_hooks/use-countdown";
import { textLinkClassName } from "@/app/_lib/text-link";

export function ResendCode({ onResend }: { onResend: () => Promise<boolean> }) {
  const { remaining, restart } = useCountdown(AUTH.otpResendSeconds);
  const [sending, setSending] = useState(false);
  const resend = async () => {
    setSending(true);
    const sent = await onResend();
    setSending(false);
    if (sent) restart();
  };
  return (
    <p className="mt-4 text-center text-sm text-foreground/55">
      {OTP_RESEND.prompt}{" "}
      {remaining > 0 ? (
        <span className="tabular-nums">
          {OTP_RESEND.waiting} {remaining}s
        </span>
      ) : (
        <button type="button" onClick={resend} disabled={sending} className={textLinkClassName}>
          {OTP_RESEND.action}
        </button>
      )}
    </p>
  );
}
