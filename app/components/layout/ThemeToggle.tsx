"use client";

import { Moon, Sun } from "lucide-react";
import { useKitchen } from "@/app/context/kitchen-context";

export function ThemeToggle() {
  const { theme, toggleTheme, hydrated } = useKitchen();

  if (!hydrated) {
    return (
      <span
        className="inline-flex h-9 w-9 rounded-full border border-border bg-bg-muted"
        aria-hidden
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-elevated text-fg-muted transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4" aria-hidden />
      ) : (
        <Sun className="h-4 w-4" aria-hidden />
      )}
    </button>
  );
}
