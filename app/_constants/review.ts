export const ADMIN_ROLE = "admin";

export const REVIEW_PATH = "/review";

export const REVIEW_COPY = {
  navGroup: "Admin",
  navLabel: "Review",
  pendingBadge: (count: number) => `${count} waiting for review`,
  pageTitle: "Review feedback",
  pageDescription: "Approve what teachers wrote before it shows in What Teachers Say on the landing page.",
  pendingTitle: "Waiting for review",
  publishedTitle: "On the website",
  pendingEmpty: "Nothing is waiting. New feedback shows up here.",
  publishedEmpty: "No feedback is on the website yet.",
  submitted: "Sent",
  updated: "Edited",
  publish: "Publish",
  unpublish: "Unpublish",
  remove: "Delete",
  removeTitle: "Delete this feedback?",
  removeBody: "It is removed for good, and the teacher can write new feedback at any time.",
  removeConfirm: "Delete feedback",
  cancel: "Cancel",
  published: "Published. It is on the landing page now.",
  unpublished: "Unpublished. It is off the landing page.",
  removed: "Feedback deleted.",
  noRating: "No rating",
} as const;

export const REVIEW_ERRORS = {
  notFound: "That feedback no longer exists.",
} as const;
