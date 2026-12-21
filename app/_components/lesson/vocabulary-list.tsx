export function VocabularyList({ vocabulary, language }: { vocabulary: readonly VocabularyNote[]; language: string }) {
  if (vocabulary.length === 0) return null;
  return (
    <section aria-labelledby="vocabulary-title" className="flex flex-col gap-4">
      <h2 id="vocabulary-title" className="text-base font-medium">
        Vocabulary
      </h2>
      <dl className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
        {vocabulary.map((note) => (
          <div key={note.term} className="flex flex-col gap-1 bg-background px-5 py-4 sm:last:odd:col-span-2">
            <dt lang={language} className="font-script text-lg">
              {note.term}
            </dt>
            <dd className="flex flex-col gap-0.5 text-sm">
              <span className="text-muted-foreground">{note.romanization}</span>
              <span>{note.meaning}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
