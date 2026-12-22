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
