export const EMAIL = {
  resendEndpoint: "https://api.resend.com/emails",
  wordmark: "mork",
  expiryPrefix: "This code expires in",
  ignoreNote: "If you did not ask for this code, you can ignore this email.",
  footer: "Mork turns written dialogues into lesson audio with a voice for every speaker.",
  logoPath: "/icon-192.png",
  colors: { brand: "#ffd900", ink: "#0a0a0a", muted: "#737373", surface: "#f5f5f5", border: "#e5e5e5", page: "#ffffff" },
} as const;

export const OTP_EMAIL: Readonly<Record<OtpEmailType, OtpEmailCopy>> = {
  "email-verification": {
    subject: "Your Mork verification code",
    heading: "Verify your email",
    body: "Enter this code in Mork to finish creating your account.",
  },
  "forget-password": {
    subject: "Your Mork password reset code",
    heading: "Reset your password",
    body: "Enter this code in Mork to choose a new password.",
  },
  "sign-in": {
    subject: "Your Mork sign in code",
    heading: "Sign in to Mork",
    body: "Enter this code in Mork to sign in.",
  },
  "change-email": {
    subject: "Confirm your new email for Mork",
    heading: "Confirm your new email",
    body: "Enter this code in Mork to confirm this email address.",
  },
};

export const WELCOME_EMAIL = {
  subject: "Welcome to Mork",
  heading: "Your account is ready",
  greeting: "Hi",
  body: [
    "Paste your first dialogue, give every speaker a voice, and Mork keeps the whole conversation in one lesson your class can replay.",
    "Write it as Name: line, with up to four speakers.",
  ],
  button: { label: "Write your first dialogue", path: "/studio/new" },
} as const;

export const PASSWORD_CHANGED_EMAIL = {
  subject: "Your Mork password was changed",
  heading: "Your password was changed",
  greeting: "Hi",
  body: [
    "The password for your Mork account was just changed, and every other device was signed out.",
    "If this was you, there is nothing else to do.",
  ],
  warning: "If you did not change it, reset your password right away to lock the account again.",
  button: { label: "Reset my password", path: "/forgot-password" },
} as const;

export const FEEDBACK_REVIEW_EMAIL = {
  subject: (name: string) => `New feedback from ${name} to review`,
  heading: "New feedback to review",
  from: (name: string, role: string, email: string) => `From ${name}, ${role} (${email}).`,
  rating: (stars: number) => `Rating: ${stars} out of 5.`,
  howToPublish: "To put it on the website, set publishedAt on its row in the testimonial table. Until then it stays hidden.",
  rowId: (id: string) => `Row id: ${id}`,
} as const;
