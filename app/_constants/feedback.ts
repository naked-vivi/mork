export const FEEDBACK_LIMITS = {
  minQuote: 20,
  maxQuote: 400,
  maxName: 60,
  maxRole: 80,
  maxRating: 5,
} as const;

export const FEEDBACK_PROMPT = {
  minCompletedGenerations: 1,
  snoozeDays: 30,
} as const;

export const FEEDBACK_PATH = "/feedback";

export const FEEDBACK_COPY = {
  pageTitle: "Share feedback",
  pageDescription: "Tell other teachers what Mork is like to use. We read every piece of feedback before it goes on the website.",
  ratingLabel: "How would you rate Mork?",
  ratingOption: (stars: number) => `${stars} out of 5`,
  quoteLabel: "Your feedback",
  quotePlaceholder: "What do you use Mork for, and what changed for you and your students?",
  quoteCount: (length: number, max: number) => `${length} of ${max}`,
  nameLabel: "Name to show",
  namePlaceholder: "Ma Su",
  roleLabel: "Role",
  rolePlaceholder: "Thai teacher, Yangon",
  langLabel: "Written in",
  consent: "Mork may show this feedback with my name and role on its website.",
  submit: "Send feedback",
  update: "Update feedback",
  sending: "Sending",
  remove: "Remove my feedback",
  removeTitle: "Remove your feedback?",
  removeBody: "It comes off the website if it is there, and you can write new feedback at any time.",
  removeConfirm: "Remove feedback",
  cancel: "Cancel",
  pending: "Waiting for review. It goes on the website once we have read it.",
  published: "On the website. Editing it sends it back for review.",
  sent: "Thank you. We will read it before it goes on the website.",
  updated: "Updated. We will read it again before it goes back on the website.",
  removed: "Your feedback is removed.",
} as const;

export const FEEDBACK_ERRORS = {
  rating: "Pick a rating from 1 to 5.",
  quoteShort: `Write at least ${FEEDBACK_LIMITS.minQuote} characters.`,
  quoteLong: `Keep it under ${FEEDBACK_LIMITS.maxQuote} characters.`,
  name: "Add the name to show.",
  role: "Add your role, for example the language you teach and where.",
  consent: "Tick the box so we may show it.",
  notFound: "There is no feedback to remove.",
} as const;

export const FEEDBACK_REQUEST = {
  title: "How is Mork working for you?",
  body: "A sentence or two helps other teachers decide whether to try it.",
  action: "Share feedback",
  dismiss: "Not now",
} as const;
