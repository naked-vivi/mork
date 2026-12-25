import { AUTH } from "@/app/_constants/auth";
import { EMAIL, FEEDBACK_REVIEW_EMAIL, OTP_EMAIL, PASSWORD_CHANGED_EMAIL, WELCOME_EMAIL } from "@/app/_constants/email";
import { SITE } from "@/app/_constants/site";

const SECONDS_PER_MINUTE = 60;

const escapeHtml = (value: string): string =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const greetingFor = (greeting: string, name: string): string => {
  const first = name.trim().split(/\s+/)[0];
  return first ? `${greeting} ${first},` : `${greeting},`;
};

const expiryLine = (): string => `${EMAIL.expiryPrefix} ${AUTH.otpExpiresInSeconds / SECONDS_PER_MINUTE} minutes.`;

const layoutHtml = ({ heading, paragraphs, code, button, notes, logoUrl }: EmailLayoutInput): string => {
  const { brand, ink, muted, surface, border, page } = EMAIL.colors;
  const paragraphHtml = paragraphs.map((text) => `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:${ink};">${escapeHtml(text)}</p>`).join("");
  const codeHtml = code
    ? `<p style="margin:8px 0 24px;padding:18px 0;background:${surface};border-radius:12px;text-align:center;font-family:'SFMono-Regular',Menlo,Consolas,monospace;font-size:32px;font-weight:600;letter-spacing:10px;color:${ink};">${escapeHtml(code)}</p>`
    : "";
  const buttonHtml = button
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;"><tr><td style="border-radius:8px;background:${brand};"><a href="${escapeHtml(button.href)}" style="display:inline-block;padding:13px 22px;font-size:15px;font-weight:600;color:${ink};text-decoration:none;">${escapeHtml(button.label)}</a></td></tr></table>`
    : "";
  const noteHtml = notes.map((text) => `<p style="margin:0 0 4px;font-size:13px;line-height:1.6;color:${muted};">${escapeHtml(text)}</p>`).join("");
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:${surface};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:${ink};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${surface};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:${page};border:1px solid ${border};border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:32px;">
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px;"><tr>
                  <td style="padding-right:10px;"><img src="${escapeHtml(logoUrl)}" width="32" height="32" alt="" style="display:block;border-radius:8px;"></td>
                  <td style="font-size:20px;font-weight:700;letter-spacing:-0.02em;color:${ink};">${EMAIL.wordmark}</td>
                </tr></table>
                <h1 style="margin:0 0 16px;font-size:22px;font-weight:600;letter-spacing:-0.01em;color:${ink};">${escapeHtml(heading)}</h1>
                ${paragraphHtml}${codeHtml}${buttonHtml}${noteHtml}
              </td>
            </tr>
          </table>
          <p style="margin:16px 0 0;font-size:12px;color:${muted};">${escapeHtml(EMAIL.footer)}</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

const layoutText = ({ heading, paragraphs, code, button, notes }: EmailLayoutInput): string =>
  [heading, "", ...paragraphs.flatMap((text) => [text, ""]), ...(code ? [code, ""] : []), ...(button ? [`${button.label}: ${button.href}`, ""] : []), ...notes, "", EMAIL.footer].join("\n");

const render = (to: string, input: EmailLayoutInput): OutgoingEmail => ({ to, subject: input.subject, html: layoutHtml(input), text: layoutText(input) });

export const otpEmail = ({ email, otp, type }: OtpEmailRequest): OutgoingEmail => {
  const copy = OTP_EMAIL[type];
  return render(email, {
    subject: copy.subject,
    heading: copy.heading,
    paragraphs: [copy.body],
    code: otp,
    notes: [expiryLine(), EMAIL.ignoreNote],
    logoUrl: `${SITE.url}${EMAIL.logoPath}`,
  });
};

export const welcomeEmail = ({ email, name }: EmailRecipient, baseUrl: string): OutgoingEmail =>
  render(email, {
    subject: WELCOME_EMAIL.subject,
    heading: WELCOME_EMAIL.heading,
    paragraphs: [greetingFor(WELCOME_EMAIL.greeting, name), ...WELCOME_EMAIL.body],
    button: { label: WELCOME_EMAIL.button.label, href: `${baseUrl}${WELCOME_EMAIL.button.path}` },
    notes: [],
    logoUrl: `${SITE.url}${EMAIL.logoPath}`,
  });

export const passwordChangedEmail = ({ email, name }: EmailRecipient, baseUrl: string): OutgoingEmail =>
  render(email, {
    subject: PASSWORD_CHANGED_EMAIL.subject,
    heading: PASSWORD_CHANGED_EMAIL.heading,
    paragraphs: [greetingFor(PASSWORD_CHANGED_EMAIL.greeting, name), ...PASSWORD_CHANGED_EMAIL.body],
    button: { label: PASSWORD_CHANGED_EMAIL.button.label, href: `${baseUrl}${PASSWORD_CHANGED_EMAIL.button.path}` },
    notes: [PASSWORD_CHANGED_EMAIL.warning],
    logoUrl: `${SITE.url}${EMAIL.logoPath}`,
  });

export const feedbackReviewEmail = (to: string, feedback: FeedbackReviewRequest, baseUrl: string): OutgoingEmail =>
  render(to, {
    subject: FEEDBACK_REVIEW_EMAIL.subject(feedback.name),
    heading: FEEDBACK_REVIEW_EMAIL.heading,
    paragraphs: [feedback.quote, FEEDBACK_REVIEW_EMAIL.from(feedback.name, feedback.role, feedback.email), FEEDBACK_REVIEW_EMAIL.rating(feedback.rating)],
    button: { label: FEEDBACK_REVIEW_EMAIL.button.label, href: `${baseUrl}${FEEDBACK_REVIEW_EMAIL.button.path}` },
    notes: [FEEDBACK_REVIEW_EMAIL.howToPublish],
    logoUrl: `${SITE.url}${EMAIL.logoPath}`,
  });
