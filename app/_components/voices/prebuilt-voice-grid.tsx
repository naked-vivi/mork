import { GEMINI_VOICES } from "@/app/_constants/voices";

export function PrebuiltVoiceGrid() {
  return (
    <section aria-labelledby="prebuilt-title" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <h2 id="prebuilt-title" className="text-base font-medium">
          Prebuilt voices
        </h2>
        <p className="text-sm text-muted-foreground">
          Gemini describes its 30 voices by character, not gender. Listen before you cast a speaker.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-3 lg:grid-cols-5">
        {GEMINI_VOICES.map((voice) => (
          <li key={voice.name} className="flex flex-col gap-0.5 bg-background px-4 py-3">
            <span className="text-sm">{voice.name}</span>
            <span className="text-xs text-muted-foreground">{voice.style}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
