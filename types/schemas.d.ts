type SignInInput = import("zod").infer<typeof import("@/app/_lib/schemas/auth").signInSchema>;
type SignUpInput = import("zod").infer<typeof import("@/app/_lib/schemas/auth").signUpSchema>;
type ForgotPasswordInput = import("zod").infer<typeof import("@/app/_lib/schemas/auth").forgotPasswordSchema>;
type OtpInput = import("zod").infer<typeof import("@/app/_lib/schemas/auth").otpSchema>;
type ResetPasswordInput = import("zod").infer<typeof import("@/app/_lib/schemas/auth").resetPasswordSchema>;
type LessonScriptInput = import("zod").infer<typeof import("@/app/_lib/schemas/lesson").lessonScriptSchema>;
type GenerationRequestInput = import("zod").infer<typeof import("@/app/_lib/schemas/lesson").generationRequestSchema>;
type UserSettingsInput = import("zod").infer<typeof import("@/app/_lib/schemas/lesson").userSettingsSchema>;
