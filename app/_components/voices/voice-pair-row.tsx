import { SpeakerDot } from "@/app/_components/shared/speaker-dot";

type VoicePairRowProps = {
  pair: { name: string; speakerAVoice: string; speakerAStyle: string; speakerBVoice: string; speakerBStyle: string };
};

export function VoicePairRow({ pair }: VoicePairRowProps) {
  const sides = [
    { key: "A" as const, voice: pair.speakerAVoice, style: pair.speakerAStyle },
    { key: "B" as const, voice: pair.speakerBVoice, style: pair.speakerBStyle },
  ];
  return (
    <li className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <span className="text-sm font-medium">{pair.name}</span>
      <span className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        {sides.map((side) => (
          <span key={side.key} className="flex items-center gap-2">
            <SpeakerDot speaker={side.key} />
            <span className="text-foreground">{side.voice}</span>
            {side.style ? <span>{side.style}</span> : null}
          </span>
        ))}
      </span>
    </li>
  );
}
