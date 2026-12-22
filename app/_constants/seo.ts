import { AUTH } from "@/app/_constants/auth";
import { SITE } from "@/app/_constants/site";

export const SEO = {
  publicPages: [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: SITE.demoPath, changeFrequency: "monthly", priority: 0.8 },
    { path: AUTH.registerPath, changeFrequency: "yearly", priority: 0.6 },
    { path: AUTH.loginPath, changeFrequency: "yearly", priority: 0.5 },
    { path: AUTH.termsPath, changeFrequency: "yearly", priority: 0.3 },
    { path: AUTH.privacyPath, changeFrequency: "yearly", priority: 0.3 },
  ],
  privatePaths: ["/dashboard", "/studio", "/voices", "/settings", "/api/", AUTH.verifyEmailPath, AUTH.verifyResetPath, AUTH.resetPasswordPath],
  noIndex: { index: false, follow: false },
} as const satisfies {
  publicPages: readonly { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[];
  privatePaths: readonly string[];
  noIndex: { index: boolean; follow: boolean };
};
