"use client";

import { TbClipboardText } from "react-icons/tb";
import { useState } from "react";
import { FormAlert } from "@/app/_components/shared/form-alert";
import { Button } from "@/app/_components/ui/button";
import { Textarea } from "@/app/_components/ui/textarea";
import { parseDialogue, turnsToScriptLines } from "@/app/_lib/parse-dialogue";

const EXAMPLE = "Ploy: สวัสดีค่ะ รับอะไรดีคะ\nTawan: ขอกาแฟเย็นหนึ่งแก้วครับ";

export function PasteDialoguePanel({ dispatch, onDone }: { dispatch: React.Dispatch<ScriptEditorAction>; onDone: () => void }) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const importLines = () => {
    const parsed = parseDialogue(text);
    if (!parsed.ok) {
      setError(parsed.error.message);
      return;
    }
    dispatch({
      type: "replaceScript",
      lines: turnsToScriptLines(parsed.data.turns, parsed.data.names, () => crypto.randomUUID()),
      speakerNames: parsed.data.names,
    });
    setError(null);
    setText("");
    onDone();
  };
  return (
    <div className="flex flex-col gap-3 border-b bg-background px-4 py-4 sm:px-5">
      <label htmlFor="paste-dialogue" className="text-sm font-medium">
        Paste a dialogue
      </label>
      <p id="paste-dialogue-hint" className="text-xs text-muted-foreground">
        One turn per line as <span className="font-mono">Name: text</span>. Lines without a name continue the previous turn. This replaces the current lines.
      </p>
      <Textarea
        id="paste-dialogue"
        aria-describedby="paste-dialogue-hint"
        rows={5}
        value={text}
        placeholder={EXAMPLE}
        className="font-script"
        onChange={(event) => setText(event.target.value)}
      />
      <FormAlert message={error} />
      <div className="flex gap-2">
        <Button type="button" size="sm" onClick={importLines} disabled={text.trim().length === 0}>
          <TbClipboardText data-icon="inline-start" />
          Import lines
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
