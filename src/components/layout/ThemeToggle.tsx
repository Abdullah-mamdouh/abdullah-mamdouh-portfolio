"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  labels: { toggle: string };
  className?: string;
};

export function ThemeToggle({ labels, className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      aria-label={labels.toggle}
      title={labels.toggle}
      className={cn(
        "relative inline-flex size-10 items-center justify-center rounded-xl text-fg-muted transition-colors hover:bg-surface hover:text-fg",
        className,
      )}
    >
      <Sun className="size-[18px] scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" aria-hidden />
      <Moon className="absolute size-[18px] scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90" aria-hidden />
    </button>
  );
}
