export const SIGN_IN_METHODS = {
  title: "Ways to sign in",
  description: "Keep at least one. Connect Google or Facebook to sign in with one click; it must use the same email as your Mork account.",
  password: {
    label: "Email and password",
    change: "Change password",
    cancel: "Cancel",
    add: "Add a password",
    noPassword: "No password yet",
  },
  connected: "Connected",
  notConnected: "Not connected",
  notSetUp: "Not set up on this site yet",
  connect: "Connect",
  disconnect: "Disconnect",
  onlyMethod: "Your only way to sign in, so it stays connected.",
  linkedSuffix: "is now connected.",
  unlinkedSuffix: "was disconnected.",
} as const;

export const CHANGE_PASSWORD = {
  current: { label: "Current password", placeholder: "Enter current password", toggleLabel: "Show current password" },
  submit: "Update password",
  submitting: "Updating password",
  success: "Password updated. Other devices were signed out.",
} as const;

export const SIGN_OUT_DIALOG = {
  title: "Sign out of Mork?",
  description: "Your drafts and lessons stay saved. Sign back in any time to pick up where you left off.",
  cancel: "Stay signed in",
  confirm: "Sign out",
  pending: "Signing out",
  failed: "Could not sign out. Try again.",
} as const;
