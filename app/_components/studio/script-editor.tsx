"use client";

import { TbClipboardText, TbDeviceFloppy, TbLoader2, TbMessagePlus, TbUserPlus, TbWand } from "react-icons/tb";
import { useRouter } from "next/navigation";
import { useReducer, useState, useTransition } from "react";
import { EmptyState } from "@/app/_components/shared/empty-state";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { LanguageSelect } from "@/app/_components/shared/language-select";
import { AudioSettingsPanel } from "@/app/_components/studio/audio-settings-panel";
import { DraftPanel } from "@/app/_components/studio/draft-panel";
import { LessonNotesPanel } from "@/app/_components/studio/lesson-notes-panel";
import { PasteDialoguePanel } from "@/app/_components/studio/paste-dialogue-panel";
import { ScriptLineRow } from "@/app/_components/studio/script-line-row";
import { SpeakerCard } from "@/app/_components/studio/speaker-card";
import { Button } from "@/app/_components/ui/button";
import { Field, FieldLabel } from "@/app/_components/ui/field";
import { Input } from "@/app/_components/ui/input";
import { DRAFT_COPY } from "@/app/_constants/drafting";
import { SCRIPT_LIMITS, STUDIO_AUDIO } from "@/app/_constants/generation";
import { defaultSpeakerName } from "@/app/_constants/voices";
import { useAudioGeneration } from "@/app/_hooks/use-audio-generation";
import { pluralize } from "@/app/_lib/format";
import { lessonScriptSchema } from "@/app/_lib/schemas/lesson";
import { canAddSpeaker, canRemoveSpeaker, createEditorState, nextSpeaker, scriptEditorReducer, toLessonInput } from "@/app/_lib/script-editor";
import { saveLessonAction } from "@/app/_server/actions/lesson-actions";
import { notifySuccess } from "@/app/_lib/notify";

const NO_AUDIO: LessonAudio = { audioUrl: null, durationSeconds: null };

type ScriptEditorProps = {
  initialScript?: Partial<LessonScript & LessonNotes>;
  initialAudio?: LessonAudio;
  draftQuota: DraftQuota;
  lessonId?: string;
  slug?: string;
};

export function ScriptEditor({ initialScript, initialAudio = NO_AUDIO, draftQuota, lessonId, slug }: ScriptEditorProps) {
  const router = useRouter();
  const [state, dispatch] = useReducer(scriptEditorReducer, initialScript, createEditorState);
  const [savedLessonId, setSavedLessonId] = useState(lessonId);
  const [audio, setAudio] = useState(initialAudio);
  const [panel, setPanel] = useState<"paste" | "draft" | null>(null);
  const [quota, setQuota] = useState(draftQuota);
  const togglePanel = (next: "paste" | "draft") => setPanel((open) => (open === next ? null : next));
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();
  const { progress, isGenerating, generate } = useAudioGeneration();
  const speakerName = (key: SpeakerKey) => state.speakers.find((speaker) => speaker.key === key)?.name || defaultSpeakerName(key);
  const upNext = nextSpeaker(state);
  const addLine = (speaker: SpeakerKey) => dispatch({ type: "addLine", id: crypto.randomUUID(), speaker });

  const persist = async (): Promise<string | null> => {
    const input = toLessonInput(state);
    const checked = lessonScriptSchema.safeParse(input);
    if (!checked.success) {
      setFormError(checked.error.issues[0]?.message ?? "Check the script before saving.");
      return null;
    }
    setFormError(null);
    const result = await saveLessonAction(input, savedLessonId);
    if (!result.ok) {
      setFormError(result.error.message);
      return null;
    }
    setSavedLessonId(result.data.id);
    return result.data.id;
  };

  const save = () =>
    startSaving(async () => {
      const id = await persist();
      if (!id) return;
      notifySuccess("Draft saved.");
      if (!lessonId) router.replace(`/studio/${id}`);
    });

  const generateAudio = async () => {
    setFormError(null);
    const result = await generate({ save: persist, model: state.model, pauseMs: state.pauseMs });
    if (!result) return;
    if (!result.ok) {
      setFormError(result.error.message);
      router.refresh();
      return;
    }
    setAudio({ audioUrl: result.data.audioUrl, durationSeconds: result.data.durationSeconds });
    notifySuccess(STUDIO_AUDIO.done);
    if (lessonId) router.refresh();
    else router.replace(`/studio/${result.data.lessonId}`);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_19rem]">
      <div className="flex min-w-0 flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_12rem]">
          <Field>
            <FieldLabel htmlFor="lesson-title">Lesson title</FieldLabel>
            <Input
              id="lesson-title"
              value={state.title}
              maxLength={SCRIPT_LIMITS.maxTitleLength}
              placeholder="At the coffee shop"
              className="font-script"
              onChange={(event) => dispatch({ type: "setTitle", title: event.target.value })}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="lesson-language">Language</FieldLabel>
            <LanguageSelect id="lesson-language" value={state.language} onValueChange={(language) => dispatch({ type: "setLanguage", language })} />
          </Field>
        </div>
        <section aria-labelledby="script-title" className="overflow-hidden rounded-2xl border bg-surface">
          <header className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
            <h2 id="script-title" className="text-sm font-medium">
              Script <span className="font-mono text-xs text-muted-foreground">{pluralize(state.lines.length, "line")}</span>
            </h2>
            <div className="flex flex-wrap gap-1">
              <Button type="button" variant="ghost" size="sm" aria-expanded={panel === "draft"} onClick={() => togglePanel("draft")}>
                <TbWand data-icon="inline-start" />
                {DRAFT_COPY.open}
              </Button>
              <Button type="button" variant="ghost" size="sm" aria-expanded={panel === "paste"} onClick={() => togglePanel("paste")}>
                <TbClipboardText data-icon="inline-start" />
                Paste dialogue
              </Button>
            </div>
          </header>
          {panel === "paste" ? <PasteDialoguePanel dispatch={dispatch} onDone={() => setPanel(null)} /> : null}
          {panel === "draft" ? <DraftPanel state={state} quota={quota} dispatch={dispatch} onQuota={setQuota} onDone={() => setPanel(null)} /> : null}
          {state.lines.length > 0 ? (
            <ol className="divide-y">
              {state.lines.map((line, index) => (
                <ScriptLineRow
                  key={line.id}
                  line={line}
                  index={index}
                  total={state.lines.length}
                  language={state.language}
                  speakerName={speakerName(line.speaker)}
                  speakers={state.speakers}
                  dispatch={dispatch}
                />
              ))}
            </ol>
          ) : (
            <div className="p-4 sm:p-5">
              <EmptyState
                icon={TbMessagePlus}
                title="No lines yet"
                description="Add a line for each turn in the conversation, or paste a whole dialogue written as Name: text, with up to four speakers."
              />
            </div>
          )}
          <footer className="flex flex-wrap gap-2 border-t px-4 py-3 sm:px-5">
            {state.speakers.map((speaker) => (
              <Button key={speaker.key} type="button" variant={upNext === speaker.key ? "secondary" : "ghost"} size="sm" onClick={() => addLine(speaker.key)}>
                Add line for {speakerName(speaker.key)}
              </Button>
            ))}
          </footer>
        </section>
        <LessonNotesPanel state={state} dispatch={dispatch} />
      </div>
      <aside className="flex flex-col gap-4 lg:sticky lg:top-20 lg:self-start">
        {state.speakers.map((speaker) => (
          <SpeakerCard key={speaker.key} speaker={speaker} removable={canRemoveSpeaker(state, speaker.key)} dispatch={dispatch} />
        ))}
        <Button type="button" variant="outline" disabled={!canAddSpeaker(state.speakers)} onClick={() => dispatch({ type: "addSpeaker" })}>
          <TbUserPlus data-icon="inline-start" />
          {canAddSpeaker(state.speakers) ? "Add speaker" : `Up to ${SCRIPT_LIMITS.maxSpeakers} speakers`}
        </Button>
        <AudioSettingsPanel
          model={state.model}
          pauseMs={state.pauseMs}
          language={state.language}
          audio={audio}
          downloadName={`${slug ?? "lesson"}.wav`}
          progress={progress}
          canGenerate={state.lines.length > 0 && !isSaving}
          onGenerate={() => void generateAudio()}
          dispatch={dispatch}
        />
        <FormAlert message={formError} />
        <Button type="button" variant="brand" onClick={save} disabled={isSaving || isGenerating}>
          {isSaving ? <TbLoader2 data-icon="inline-start" className="animate-spin" /> : <TbDeviceFloppy data-icon="inline-start" />}
          {isSaving ? "Saving" : "Save draft"}
        </Button>
      </aside>
    </div>
  );
}
