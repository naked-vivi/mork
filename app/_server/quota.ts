import "server-only";
import { formatResetTime } from "@/app/_lib/format";
import { computeDailyQuota, quotaWindowStart } from "@/app/_lib/quota";
import { getDb } from "@/app/_server/db";
import { getQuotaEnv } from "@/app/_server/env";

export const getDailyQuota = async (userId: string, now: Date = new Date()): Promise<DailyQuota> => {
  const used = await getDb().generationJob.count({
    where: { userId, createdAt: { gte: quotaWindowStart(now) }, status: { not: "FAILED" } },
  });
  return computeDailyQuota(used, getQuotaEnv().DAILY_GENERATION_LIMIT, now);
};

export const checkQuota = async (userId: string): Promise<Result<DailyQuota>> => {
  const quota = await getDailyQuota(userId);
  return quota.remaining > 0
    ? { ok: true, data: quota }
    : {
        ok: false,
        error: {
          code: "QUOTA_EXCEEDED",
          message: `You have used all ${quota.limit} generations for today. The limit resets at ${formatResetTime(quota.resetsAt)}.`,
        },
      };
};
