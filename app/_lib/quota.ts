import { QUOTA_UTC_OFFSET_MINUTES } from "@/app/_constants/generation";
import { MS_PER_DAY, MS_PER_MINUTE } from "@/app/_constants/time";

export const quotaWindowStart = (now: Date, offsetMinutes: number = QUOTA_UTC_OFFSET_MINUTES): Date => {
  const offsetMs = offsetMinutes * MS_PER_MINUTE;
  const localDayStart = Math.floor((now.getTime() + offsetMs) / MS_PER_DAY) * MS_PER_DAY;
  return new Date(localDayStart - offsetMs);
};

export const computeDailyQuota = (used: number, limit: number, now: Date): DailyQuota => ({
  used,
  limit,
  remaining: Math.max(0, limit - used),
  resetsAt: new Date(quotaWindowStart(now).getTime() + MS_PER_DAY),
});
