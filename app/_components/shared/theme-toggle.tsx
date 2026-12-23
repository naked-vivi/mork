"use client";

import { TbMoon, TbSun } from "react-icons/tb";
import { useTheme } from "next-themes";
import { Button } from "@/app/_components/ui/button";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Switch between dark and light theme"
      className={className}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <TbSun className="hidden dark:block" />
      <TbMoon className="block dark:hidden" />
    </Button>
  );
}
