type OtpEmailType = "sign-in" | "email-verification" | "forget-password" | "change-email";

type OtpEmailCopy = {
  readonly subject: string;
  readonly heading: string;
  readonly body: string;
};

type OtpEmailRequest = {
  readonly email: string;
  readonly otp: string;
  readonly type: OtpEmailType;
};

type OutgoingEmail = {
  readonly to: string;
  readonly subject: string;
  readonly html: string;
  readonly text: string;
};

type EmailRecipient = {
  readonly email: string;
  readonly name: string;
};

type EmailLayoutInput = {
  readonly subject: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly code?: string;
  readonly button?: { readonly label: string; readonly href: string };
  readonly notes: readonly string[];
  readonly logoUrl: string;
};

type FeedbackReviewRequest = {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: string;
  readonly quote: string;
  readonly rating: number;
};
