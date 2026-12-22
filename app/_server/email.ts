import "server-only";
import { EMAIL } from "@/app/_constants/email";
import { otpEmail } from "@/app/_lib/otp-email";
import { getEmailEnv, isEmailConfigured } from "@/app/_server/env";

const sendWithResend = async (message: OutgoingEmail): Promise<void> => {
  const { RESEND_API_KEY, EMAIL_FROM } = getEmailEnv();
  const response = await fetch(EMAIL.resendEndpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: EMAIL_FROM, to: [message.to], subject: message.subject, html: message.html, text: message.text }),
  });
  if (!response.ok) throw new Error(`Resend refused the email with status ${response.status}: ${await response.text()}`);
};

export const assertEmailConfigured = (): void => {
  if (process.env.NODE_ENV !== "development") getEmailEnv();
};

export const sendOtpEmail = async (request: OtpEmailRequest): Promise<void> => {
  if (process.env.NODE_ENV === "development" && !isEmailConfigured()) {
    console.info(`[mork] ${request.type} code for ${request.email}: ${request.otp}`);
    return;
  }
  try {
    await sendWithResend(otpEmail(request));
  } catch (error) {
    console.error("[mork] could not send the code email", error);
  }
};
