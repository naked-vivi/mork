import "server-only";
import { EMAIL } from "@/app/_constants/email";
import { feedbackReviewEmail, otpEmail, passwordChangedEmail, welcomeEmail } from "@/app/_lib/email-templates";
import { getAuthEnv, getEmailEnv, getFeedbackReviewEmail, isEmailConfigured } from "@/app/_server/env";

const isLocalPreview = (): boolean => process.env.NODE_ENV === "development" && !isEmailConfigured();

const sendWithResend = async (message: OutgoingEmail): Promise<void> => {
  const { RESEND_API_KEY, EMAIL_FROM } = getEmailEnv();
  const response = await fetch(EMAIL.resendEndpoint, {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: EMAIL_FROM, to: [message.to], subject: message.subject, html: message.html, text: message.text }),
  });
  if (!response.ok) throw new Error(`Resend refused the email with status ${response.status}: ${await response.text()}`);
};

const deliver = async (message: OutgoingEmail, localNote: string): Promise<void> => {
  if (isLocalPreview()) {
    console.info(`[mork] ${message.subject} for ${message.to}${localNote}`);
    return;
  }
  try {
    await sendWithResend(message);
  } catch (error) {
    console.error(`[mork] could not send "${message.subject}"`, error);
  }
};

const baseUrl = (): string => getAuthEnv().BETTER_AUTH_URL.replace(/\/$/, "");

export const assertEmailConfigured = (): void => {
  if (process.env.NODE_ENV !== "development") getEmailEnv();
};

export const sendOtpEmail = (request: OtpEmailRequest): Promise<void> => deliver(otpEmail(request), `: ${request.otp}`);

export const sendWelcomeEmail = (recipient: EmailRecipient): Promise<void> => deliver(welcomeEmail(recipient, baseUrl()), "");

export const sendPasswordChangedEmail = (recipient: EmailRecipient): Promise<void> => deliver(passwordChangedEmail(recipient, baseUrl()), "");

export const sendFeedbackReviewEmail = async (feedback: FeedbackReviewRequest): Promise<void> => {
  const reviewer = getFeedbackReviewEmail();
  if (reviewer) await deliver(feedbackReviewEmail(reviewer, feedback, baseUrl()), "");
};
