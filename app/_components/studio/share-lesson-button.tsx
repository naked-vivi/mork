"use client";

import { TbCopy, TbExternalLink, TbShare, TbWorld } from "react-icons/tb";
import { useState, useTransition } from "react";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { Button } from "@/app/_components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/app/_components/ui/input-group";
import { Label } from "@/app/_components/ui/label";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/app/_components/ui/popover";
import { Switch } from "@/app/_components/ui/switch";
import { SHARE_LESSON } from "@/app/_constants/sharing";
import { SITE } from "@/app/_constants/site";
import { useHasMounted } from "@/app/_hooks/use-has-mounted";
import { studentLessonPath } from "@/app/_lib/lesson-links";
import { notifyError, notifySuccess } from "@/app/_lib/notify";
import { setLessonSharingAction } from "@/app/_server/actions/lesson-actions";

type ShareLessonButtonProps = {
  lessonId: string;
  slug: string;
  initialShared: boolean;
  hasAudio: boolean;
};

export function ShareLessonButton({ lessonId, slug, initialShared, hasAudio }: ShareLessonButtonProps) {
  const [isShared, setIsShared] = useState(initialShared);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const hasMounted = useHasMounted();
  const path = studentLessonPath(slug);
  const url = new URL(path, hasMounted ? window.location.origin : SITE.url).toString();

  const toggle = (next: boolean) =>
    startTransition(async () => {
      setError(null);
      const result = await setLessonSharingAction({ lessonId, isPublic: next });
      if (!result.ok) {
        setError(result.error.message);
        return;
      }
      setIsShared(result.data.isPublic);
      notifySuccess(result.data.isPublic ? SHARE_LESSON.sharedToast : SHARE_LESSON.unsharedToast);
    });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      notifySuccess(SHARE_LESSON.copied);
    } catch {
      notifyError(SHARE_LESSON.copyFailed);
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          {isShared ? <TbWorld data-icon="inline-start" /> : <TbShare data-icon="inline-start" />}
          {isShared ? SHARE_LESSON.triggerShared : SHARE_LESSON.trigger}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" aria-labelledby="share-lesson-title" className="w-80 gap-4 p-4">
        <PopoverHeader>
          <PopoverTitle id="share-lesson-title" className="font-mono text-xs font-normal tracking-wide text-muted-foreground uppercase">
            {SHARE_LESSON.title}
          </PopoverTitle>
          <PopoverDescription className="text-xs leading-relaxed">
            {isShared ? (hasAudio ? SHARE_LESSON.on : SHARE_LESSON.onNoAudio) : SHARE_LESSON.off}
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex min-h-11 items-center justify-between gap-3">
          <Label htmlFor="share-lesson-switch" className="text-sm font-medium">
            {SHARE_LESSON.switchLabel}
          </Label>
          <Switch id="share-lesson-switch" checked={isShared} disabled={isPending} onCheckedChange={toggle} />
        </div>
        <FormAlert message={error} />
        {isShared ? (
          <div className="flex flex-col gap-2">
            <InputGroup>
              <InputGroupInput readOnly value={url} aria-label={SHARE_LESSON.linkLabel} className="font-mono text-xs" onFocus={(event) => event.currentTarget.select()} />
              <InputGroupAddon align="inline-end" className="py-0">
                <InputGroupButton size="icon-sm" aria-label={SHARE_LESSON.copy} onClick={() => void copy()} className="cursor-pointer text-muted-foreground hover:text-foreground">
                  <TbCopy aria-hidden="true" className="size-[18px]" />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <Button asChild variant="outline">
              <a href={path} target="_blank" rel="noopener noreferrer">
                <TbExternalLink data-icon="inline-start" />
                {SHARE_LESSON.open}
              </a>
            </Button>
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}
