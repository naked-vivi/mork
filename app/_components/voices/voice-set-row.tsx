import { SpeakerDot } from "@/app/_components/shared/speaker-dot";
import { SPEAKER_KEYS } from "@/app/_constants/voices";

export function VoiceSetRow({ set }: { set: VoiceSetItem }) {
  return (
    <li className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <span className="text-sm font-medium">{set.name}</span>
      <span className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        {set.voices.map((voice, index) => (
          <span key={SPEAKER_KEYS[index]} className="flex items-center gap-2">
            <SpeakerDot speaker={SPEAKER_KEYS[index]} />
            <span className="text-foreground">{voice.voice}</span>
            {voice.style ? <span>{voice.style}</span> : null}
          </span>
        ))}
      </span>
    </li>
  );
}
