import { type ExternalToast, toast } from "sonner";
import { TOAST_TITLES } from "@/app/_constants/toast";

export const notifySuccess = (description: string, options?: ExternalToast) => toast.success(TOAST_TITLES.success, { ...options, description });

export const notifyError = (description: string, options?: ExternalToast) => toast.error(TOAST_TITLES.error, { ...options, description });
