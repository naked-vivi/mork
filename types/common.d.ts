type AppErrorCode =
  | "BAD_INPUT"
  | "UNAUTHORIZED"
  | "NOT_FOUND"
  | "QUOTA_EXCEEDED"
  | "REGION_BLOCKED"
  | "UPSTREAM_ERROR"
  | "CONFIG_MISSING";

type AppError = {
  readonly code: AppErrorCode;
  readonly message: string;
};

type Result<T, E = AppError> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: E };

type NavLink = {
  readonly label: string;
  readonly href: string;
};

type AppNavItem = NavLink & {
  readonly icon: import("lucide-react").LucideIcon;
};

type PillVariant = "brand" | "foreground" | "white" | "background" | "outline";

type PillSize = "md" | "lg";
