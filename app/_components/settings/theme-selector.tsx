"use client";

import { TbDeviceDesktop, TbMoon, TbSun } from "react-icons/tb";
import { useTheme } from "next-themes";
import { Button } from "@/app/_components/ui/button";
import { useHasMounted } from "@/app/_hooks/use-has-mounted";

const THEMES = [
  { value: "dark", label: "Dark", icon: TbMoon },
  { value: "light", label: "Light", icon: TbSun },
  { value: "system", label: "System", icon: TbDeviceDesktop },
] as const;

export function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const mounted = useHasMounted();
  return (
    <div role="group" aria-label="Theme" className="flex flex-wrap gap-2">
      {THEMES.map(({ value, label, icon: Icon }) => (
        <Button
          key={value}
          type="button"
          variant={mounted && theme === value ? "secondary" : "outline"}
          aria-pressed={mounted && theme === value}
          onClick={() => setTheme(value)}
        >
          <Icon data-icon="inline-start" />
          {label}
        </Button>
      ))}
    </div>
  );
}
