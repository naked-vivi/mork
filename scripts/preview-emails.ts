import { mkdirSync, writeFileSync } from "node:fs";
import { feedbackReviewEmail, otpEmail, passwordChangedEmail, welcomeEmail } from "@/app/_lib/email-templates";

const OUTPUT = ".email-preview";
const BASE_URL = process.env.BETTER_AUTH_URL ?? "http://localhost:15823";
const RECIPIENT = { email: "teacher@example.com", name: "Kru Ploy" };
const SAMPLE_CODE = "482913";

const emails: Readonly<Record<string, OutgoingEmail>> = {
  "verify-email": otpEmail({ email: RECIPIENT.email, otp: SAMPLE_CODE, type: "email-verification" }),
  "reset-password": otpEmail({ email: RECIPIENT.email, otp: SAMPLE_CODE, type: "forget-password" }),
  welcome: welcomeEmail(RECIPIENT, BASE_URL),
  "password-changed": passwordChangedEmail(RECIPIENT, BASE_URL),
  "feedback-review": feedbackReviewEmail("reviewer@example.com", {
    id: "sample-row-id",
    email: RECIPIENT.email,
    name: RECIPIENT.name,
    role: "Sample role",
    quote: "Sample feedback text, used only to preview this email.",
    rating: 5,
  }),
};

mkdirSync(OUTPUT, { recursive: true });
for (const [name, email] of Object.entries(emails)) {
  writeFileSync(`${OUTPUT}/${name}.html`, email.html);
  writeFileSync(`${OUTPUT}/${name}.txt`, `Subject: ${email.subject}\n\n${email.text}`);
}
console.log(`Wrote ${Object.keys(emails).length} emails to ${OUTPUT}/`);
