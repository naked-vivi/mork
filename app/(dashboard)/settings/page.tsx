import type { Metadata } from "next";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { QuotaMeter } from "@/app/_components/dashboard/quota-meter";
import { LessonDefaultsForm } from "@/app/_components/settings/lesson-defaults-form";
import { SettingsSection } from "@/app/_components/settings/settings-section";
import { ThemeSelector } from "@/app/_components/settings/theme-selector";
import { getDailyQuota } from "@/app/_server/quota";
import { requireSession } from "@/app/_server/session";
import { getUserSettings } from "@/app/_server/settings";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const session = await requireSession();
  const [settings, quota] = await Promise.all([getUserSettings(session.user.id), getDailyQuota(session.user.id)]);
  return (
    <>
      <PageHeader title="Settings" description="Your profile, lesson defaults, daily quota and appearance." />
      <div className="flex flex-col gap-8">
        <SettingsSection id="profile-title" title="Profile" description="The name students see on lessons you share.">
          <dl className="grid gap-4 rounded-xl border bg-surface p-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-muted-foreground">Name</dt>
              <dd className="text-sm">{session.user.name}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-muted-foreground">Email</dt>
              <dd className="truncate text-sm">{session.user.email}</dd>
            </div>
          </dl>
        </SettingsSection>
        <SettingsSection id="defaults-title" title="Lesson defaults" description="Applied whenever you start a new dialogue.">
          <LessonDefaultsForm initial={settings} />
        </SettingsSection>
        <SettingsSection
          id="quota-title"
          title="Daily generation quota"
          description="Each account shares the free Gemini quota fairly. Failed generations do not count."
        >
          <QuotaMeter quota={quota} className="max-w-sm rounded-xl border bg-surface p-4" />
        </SettingsSection>
        <SettingsSection id="appearance-title" title="Appearance" description="Mork is built dark first. Light and system themes are here too.">
          <ThemeSelector />
        </SettingsSection>
      </div>
    </>
  );
}
