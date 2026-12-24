import { TbDownload } from "react-icons/tb";
import { Button } from "@/app/_components/ui/button";

type AudioPlayerProps = {
  src: string;
  label: string;
  downloadName: string;
};

export function AudioPlayer({ src, label, downloadName }: AudioPlayerProps) {
  return (
    <div className="@container">
      <div className="flex flex-col gap-3 @md:flex-row @md:items-center">
        <audio controls preload="metadata" src={src} className="w-full" aria-label={label} />
        <Button asChild variant="outline" size="sm">
          <a href={src} download={downloadName}>
            <TbDownload data-icon="inline-start" />
            WAV
          </a>
        </Button>
      </div>
    </div>
  );
}
