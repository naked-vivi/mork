import { TbPlayerPlayFilled, TbRefresh } from "react-icons/tb";
import { DEMO_LESSON } from "@/app/_constants/demo-lesson";

const SURFACE =
  "absolute inset-0 flex items-center justify-center bg-[radial-gradient(120%_100%_at_25%_10%,#fafafa_0%,#d4d4d4_50%,#8a8a8a_100%)] p-8 text-neutral-900 grayscale";

const BARS = [0.4, 0.7, 0.5, 0.9, 0.6, 0.3, 0.8, 0.55, 0.95, 0.45, 0.7, 0.35, 0.85, 0.5, 0.65, 0.4, 0.9, 0.6, 0.3, 0.75];

const HIGHLIGHT_START = 8;
const HIGHLIGHT_END = 13;

export function FeatureArt({ kind }: { kind: FeatureArtKind }) {
  if (kind === "script") {
    return (
      <div className={SURFACE}>
        <ol className="flex w-full max-w-sm flex-col gap-2 rounded-xl bg-white/90 p-4 shadow-[0_24px_40px_rgba(0,0,0,0.25)]">
          {DEMO_LESSON.lines.slice(0, 4).map((line) => (
            <li key={line.id} className="flex items-center gap-3 rounded-lg bg-neutral-100 px-3 py-2">
              <span className={`size-2 shrink-0 rounded-full ${line.speaker === "A" ? "bg-neutral-900" : "bg-neutral-500"}`} />
              <span lang="th" className="truncate font-script text-sm">
                {line.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  if (kind === "regenerate") {
    return (
      <div className={SURFACE}>
        <div className="relative flex h-28 w-full max-w-sm items-center gap-1.5 rounded-xl bg-white/90 px-4 shadow-[0_24px_40px_rgba(0,0,0,0.25)]">
          {BARS.map((height, index) => (
            <span
              key={index}
              className={`w-full rounded-full ${index >= HIGHLIGHT_START && index <= HIGHLIGHT_END ? "bg-neutral-900" : "bg-neutral-400"}`}
              style={{ height: `${height * 70}%` }}
            />
          ))}
          <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white">
            <TbRefresh aria-hidden="true" className="size-3" />
            Line 4
          </span>
        </div>
      </div>
    );
  }
  return (
    <div className={SURFACE}>
      <div className="flex h-full max-h-72 w-40 flex-col gap-3 rounded-[1.75rem] border-4 border-neutral-900 bg-white p-4 shadow-[0_24px_40px_rgba(0,0,0,0.3)]">
        <span className="h-2 w-16 rounded-full bg-neutral-300" />
        <span lang="th" className="font-script text-sm font-semibold">
          ที่ร้านกาแฟ
        </span>
        <span className="flex items-center gap-2 rounded-lg bg-neutral-900 px-2 py-1.5 text-white">
          <TbPlayerPlayFilled aria-hidden="true" className="size-3" />
          <span className="h-1 flex-1 rounded-full bg-white/40" />
        </span>
        {[0, 1, 2].map((row) => (
          <span key={row} className="flex flex-col gap-1">
            <span className="h-1.5 w-full rounded-full bg-neutral-300" />
            <span className="h-1.5 w-2/3 rounded-full bg-neutral-200" />
          </span>
        ))}
      </div>
    </div>
  );
}
