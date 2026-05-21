"use client";

import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg text-fg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="India Kitchen home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-fg">
            <UtensilsCrossed className="h-4 w-4" aria-hidden />
          </span>
          <span className="text-sm font-semibold tracking-tight">India Kitchen</span>
        </Link>

        <ThemeToggle />
      </div>
    </header>
  );
}
