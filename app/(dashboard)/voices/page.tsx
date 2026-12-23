import { TbMicrophone } from "react-icons/tb";
import type { Metadata } from "next";
import { PageHeader } from "@/app/_components/dashboard/page-header";
import { EmptyState } from "@/app/_components/shared/empty-state";
import { PrebuiltVoiceGrid } from "@/app/_components/voices/prebuilt-voice-grid";
import { VoiceRecorder } from "@/app/_components/voices/voice-recorder";
import { VoiceSetRow } from "@/app/_components/voices/voice-set-row";
import { requireSession } from "@/app/_server/session";
import { listVoiceSets } from "@/app/_server/settings";

export const metadata: Metadata = { title: "Voices" };

export default async function VoicesPage() {
  const session = await requireSession();
  const sets = await listVoiceSets(session.user.id);
  return (
    <>
      <PageHeader title="Voices" description="Record your own voice, keep voice sets you like, and browse the prebuilt voices." />
      <VoiceRecorder />
      <section aria-labelledby="sets-title" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 id="sets-title" className="text-base font-medium">
            Saved voice sets
          </h2>
          <p className="text-sm text-muted-foreground">A voice for every speaker, however many there are, ready for your next dialogue.</p>
        </div>
        {sets.length > 0 ? (
          <ul className="divide-y overflow-hidden rounded-2xl border bg-surface">
            {sets.map((set) => (
              <VoiceSetRow key={set.id} set={set} />
            ))}
          </ul>
        ) : (
          <EmptyState
            icon={TbMicrophone}
            title="No saved voice sets yet"
            description="When a voice combination works well for a lesson, save it here so the next dialogue starts with the same cast."
          />
        )}
      </section>
      <PrebuiltVoiceGrid />
    </>
  );
}
