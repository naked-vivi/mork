type AuthMode = "signUp" | "signIn";

type SocialProviderId = "google" | "facebook";

type EnabledSocialProviders = Readonly<Record<SocialProviderId, boolean>>;

type AuthModeCopy = {
  readonly title: string;
  readonly description: string;
  readonly socialVerb: string;
  readonly submit: string;
  readonly submitting: string;
  readonly switchPrompt: string;
  readonly switchLabel: string;
  readonly path: string;
};

type AuthStep = "forgotPassword" | "verifyReset" | "resetPassword" | "verifyEmail";

type OtpPurpose = "email-verification" | "forget-password";

type AuthStepCopy = {
  readonly title: string;
  readonly description: string;
  readonly submit: string;
  readonly submitting: string;
  readonly footerPrompt: string;
  readonly footerLabel: string;
  readonly footerHref: string;
};

type PasswordFieldCopy = {
  readonly label: string;
  readonly placeholder: string;
  readonly toggleLabel: string;
};

type SignInProviderId = "credential" | SocialProviderId;

type SettingsNotice = {
  readonly tone: "success" | "error";
  readonly message: string;
};

type SignInAccount = {
  readonly id: string;
  readonly providerId: string;
};
