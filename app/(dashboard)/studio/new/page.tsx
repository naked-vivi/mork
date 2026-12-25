import type { Metadata } from "next";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { ScriptEditor } from "@/app/_components/studio/script-editor";
import { requireSession } from "@/app/_server/session";
import { getDraftQuota } from "@/app/_server/drafting";
import { getUserSettings } from "@/app/_server/settings";

export const metadata: Metadata = { title: "New dialogue" };

export default async function NewDialoguePage() {
  const session = await requireSession();
  const [settings, draftQuota] = await Promise.all([getUserSettings(session.user.id), getDraftQuota(session.user.id)]);
  return (
    <>
      <PageHeader title="New dialogue" description="Write the dialogue, give every speaker a voice, and save the draft to your library." />
      <ScriptEditor initialScript={{ language: settings.defaultLanguage }} draftQuota={draftQuota} />
    </>
  );
}
