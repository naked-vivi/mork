export const AUTH = {
  minPasswordLength: 8,
  maxPasswordLength: 128,
  maxNameLength: 60,
  loginPath: "/login",
  registerPath: "/register",
  homePath: "/dashboard",
  redirectParam: "next",
} as const;
