import { Search } from "lucide-react";
import { Input } from "@/app/_components/ui/input";

export function LessonSearch({ query }: { query: string }) {
  return (
    <form role="search" action="/dashboard" className="relative w-full sm:max-w-xs">
      <label htmlFor="lesson-search" className="sr-only">
        Search lessons by title
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input id="lesson-search" name="q" type="search" defaultValue={query} placeholder="Search by title" className="h-9 pl-9" />
    </form>
  );
}
