import { AUTH } from "@/app/_constants/auth";
import { EMAIL, OTP_EMAIL } from "@/app/_constants/email";

const SECONDS_PER_MINUTE = 60;

const expiryLine = (): string => `${EMAIL.expiryPrefix} ${AUTH.otpExpiresInSeconds / SECONDS_PER_MINUTE} minutes.`;

const otpEmailHtml = (copy: OtpEmailCopy, otp: string): string => {
  const { brand, ink, muted, surface, border, page } = EMAIL.colors;
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:${surface};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:${ink};">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${surface};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:${page};border:1px solid ${border};border-radius:16px;overflow:hidden;">
            <tr><td style="height:6px;background:${brand};font-size:0;line-height:0;">&nbsp;</td></tr>
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 24px;font-size:20px;font-weight:600;letter-spacing:-0.02em;">${EMAIL.wordmark}</p>
                <h1 style="margin:0 0 8px;font-size:22px;font-weight:600;letter-spacing:-0.01em;">${copy.heading}</h1>
                <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:${muted};">${copy.body}</p>
                <p style="margin:0 0 24px;padding:18px 0;background:${surface};border-radius:12px;text-align:center;font-family:'SFMono-Regular',Menlo,Consolas,monospace;font-size:32px;font-weight:600;letter-spacing:10px;">${otp}</p>
                <p style="margin:0 0 4px;font-size:13px;line-height:1.6;color:${muted};">${expiryLine()}</p>
                <p style="margin:0;font-size:13px;line-height:1.6;color:${muted};">${EMAIL.ignoreNote}</p>
              </td>
            </tr>
          </table>
          <p style="margin:16px 0 0;font-size:12px;color:${muted};">${EMAIL.footer}</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
};

const otpEmailText = (copy: OtpEmailCopy, otp: string): string =>
  [copy.heading, "", copy.body, "", otp, "", expiryLine(), EMAIL.ignoreNote, "", EMAIL.footer].join("\n");

export const otpEmail = ({ email, otp, type }: OtpEmailRequest): OutgoingEmail => {
  const copy = OTP_EMAIL[type];
  return { to: email, subject: copy.subject, html: otpEmailHtml(copy, otp), text: otpEmailText(copy, otp) };
};
