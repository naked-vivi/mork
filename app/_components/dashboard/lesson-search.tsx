import { TbSearch } from "react-icons/tb";
import { Input } from "@/app/_components/ui/input";

export function LessonSearch({ query }: { query: string }) {
  return (
    <form role="search" action="/dashboard" className="relative w-full sm:max-w-xs">
      <label htmlFor="lesson-search" className="sr-only">
        Search lessons by title
      </label>
      <TbSearch aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input id="lesson-search" name="q" type="search" defaultValue={query} placeholder="Search by title" className="pl-10" />
    </form>
  );
}
