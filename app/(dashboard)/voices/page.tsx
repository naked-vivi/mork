import { Mic } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { EmptyState } from "@/app/_components/shared/empty-state";
import { PrebuiltVoiceGrid } from "@/app/_components/voices/prebuilt-voice-grid";
import { VoicePairRow } from "@/app/_components/voices/voice-pair-row";
import { VoiceRecorder } from "@/app/_components/voices/voice-recorder";
import { requireSession } from "@/app/_server/session";
import { listVoicePairs } from "@/app/_server/settings";

export const metadata: Metadata = { title: "Voices" };

export default async function VoicesPage() {
  const session = await requireSession();
  const pairs = await listVoicePairs(session.user.id);
  return (
    <>
      <PageHeader title="Voices" description="Record your own voice, keep speaker pairs you like, and browse the prebuilt voices." />
      <VoiceRecorder />
      <section aria-labelledby="pairs-title" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 id="pairs-title" className="text-base font-medium">
            Saved pairs
          </h2>
          <p className="text-sm text-muted-foreground">A speaker A and B combination you can apply to any new dialogue.</p>
        </div>
        {pairs.length > 0 ? (
          <ul className="divide-y overflow-hidden rounded-2xl border bg-surface">
            {pairs.map((pair) => (
              <VoicePairRow key={pair.id} pair={pair} />
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={Mic}
            title="No saved pairs yet"
            description="When a voice combination works well for a lesson, save it here so the next dialogue starts with the same cast."
          />
        )}
      </section>
      <PrebuiltVoiceGrid />
    </>
  );
}
