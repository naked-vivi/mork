import { AUTH } from "@/app/_constants/auth";

export const AUTH_MODES: Readonly<Record<AuthMode, AuthModeCopy>> = {
  signUp: {
    title: "Create an account 🚀",
    description: "Give every speaker in your dialogue a voice.",
    socialVerb: "Sign up with",
    submit: "Create account",
    submitting: "Creating account",
    switchPrompt: "Already have an account?",
    switchLabel: "Log in",
    path: "/register",
  },
  signIn: {
    title: "Welcome back! 🙌",
    description: "Pick up your lessons where you left off.",
    socialVerb: "Sign in with",
    submit: "Sign in",
    submitting: "Signing in",
    switchPrompt: "Don't have an account?",
    switchLabel: "Sign up",
    path: "/login",
  },
};

export const SOCIAL_PROVIDERS: readonly { id: SocialProviderId; label: string }[] = [
  { id: "google", label: "Google" },
  { id: "facebook", label: "Facebook" },
];

export const SOCIAL_ERROR_MESSAGE = "We could not sign you in with that account. Try again, or use your email instead.";

export const SOCIAL_ERROR_MESSAGES: Readonly<Record<string, string>> = {
  account_not_linked: "This email already has a Mork account. Sign in with your email and password, then connect this account in Settings.",
  email_not_found: "That account did not share an email address. Allow email access when asked, or sign up with your email instead.",
  email_not_verified: "Verify your email address first, then try again.",
  account_already_linked_to_different_user: "That account is already connected to a different Mork account.",
  email_does_not_match: "Connect an account that uses the same email address as your Mork account.",
  unable_to_link_account: "We could not connect that account. Try again in a moment.",
};

export const AUTH_FIELDS = {
  firstName: { label: "First name", placeholder: "Your Name", autoComplete: "given-name" },
  lastName: { label: "Last name", placeholder: "Optional", autoComplete: "family-name" },
  email: { label: "Email", placeholder: "Enter Email", autoComplete: "email" },
  password: { label: "Password", placeholder: "Enter password", toggleLabel: "Show password" },
  confirmPassword: { label: "Confirm password", placeholder: "Repeat password", toggleLabel: "Show confirmed password" },
  newPassword: { label: "New password", placeholder: "Enter new password", toggleLabel: "Show new password" },
  otp: { label: "Verification code" },
  forgotPassword: "Forgot password?",
  consent: { prefix: "I agree to the", terms: "Terms", joiner: "and", privacy: "Privacy Policy" },
} as const;

export const AUTH_STEPS: Readonly<Record<AuthStep, AuthStepCopy>> = {
  forgotPassword: {
    title: "Forgot your password? 😁",
    description: `Enter your email and we will send you a ${AUTH.otpLength} digit code.`,
    submit: "Send code",
    submitting: "Sending code",
    footerPrompt: "Remembered it?",
    footerLabel: "Back to sign in",
    footerHref: AUTH.loginPath,
  },
  verifyReset: {
    title: "Check your email 👋",
    description: `Enter the ${AUTH.otpLength} digit code we sent to`,
    submit: "Verify code",
    submitting: "Checking code",
    footerPrompt: "Wrong email?",
    footerLabel: "Use another email",
    footerHref: AUTH.forgotPasswordPath,
  },
  resetPassword: {
    title: "Set a new password ✨",
    description: "Choose a new password for",
    submit: "Update password",
    submitting: "Updating password",
    footerPrompt: "Code not working?",
    footerLabel: "Ask for a new one",
    footerHref: AUTH.forgotPasswordPath,
  },
  verifyEmail: {
    title: "Verify your email 👀",
    description: `Enter the ${AUTH.otpLength} digit code we sent to`,
    submit: "Verify email",
    submitting: "Verifying email",
    footerPrompt: "Wrong email?",
    footerLabel: "Sign up again",
    footerHref: AUTH.registerPath,
  },
};

export const OTP_RESEND = {
  prompt: "Did not get a code?",
  action: "Send a new code",
  waiting: "Send a new code in",
  sent: "A new code is on its way. Check your inbox.",
} as const;

export const AUTH_SUCCESS = {
  emailVerified: "Your email is verified. Welcome to Mork.",
  passwordReset: "Your password is updated.",
} as const;

export const RESET_CODE_MISSING = "This page lost your code. Ask for a new one to continue.";

export const AUTH_SHOWCASE = {
  name: "mork",
  role: "Dialogue audio for language teachers",
  quote: "Write the conversation once. Every speaker gets a voice of their own, and every student gets one link to replay it.",
  mockupUrl: "mork.vivianaein.dev/studio",
  mockupImage: "/auth/mork-studio.jpg",
  mockupWidth: 1440,
  mockupHeight: 900,
  mockupAlt: "Mork studio editing a Thai coffee shop dialogue between Ploy and Tawan",
} as const;

export const FLUTED_GLASS = {
  colorBack: "#00000000",
  colorShadow: "#000000",
  colorHighlight: "#ffffff",
  shape: "lines",
  distortionShape: "prism",
  size: 0.9,
  shadows: 0.35,
  highlights: 0.08,
  distortion: 0.5,
  edges: 0.3,
  grainOverlay: 0.18,
  grainMixer: 0.1,
  fit: "cover",
} as const;
