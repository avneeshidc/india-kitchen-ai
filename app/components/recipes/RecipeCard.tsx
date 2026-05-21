"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Flame } from "lucide-react";
import type { RecipeCard as RecipeCardType } from "@/app/lib/filterRecipes";

type Props = {
  card: RecipeCardType;
  index: number;
};

export function RecipeCard({ card, index }: Props) {
  const { state, dish } = card;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
    >
      <Link
        href={`/recipe/${dish.slug}`}
        className="group flex min-h-[180px] flex-col rounded-2xl border border-border bg-bg-elevated p-5 shadow-[var(--shadow)] transition-all duration-300 hover:border-border-strong hover:shadow-[var(--shadow-lg)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:min-h-[200px] sm:p-6"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-xl bg-bg-muted text-3xl"
            aria-hidden
          >
            {dish.emoji}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors group-hover:border-accent group-hover:bg-accent-soft group-hover:text-accent">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </div>

        <p className="text-xs font-medium uppercase tracking-widest text-fg-subtle">
          {state}
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-fg sm:text-2xl">
          {dish.name}
        </h2>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5 text-xs font-medium text-fg-muted">
          <span className="inline-flex items-center gap-1 rounded-full bg-bg-muted px-2.5 py-1">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {dish.time}
          </span>
          <span className="rounded-full bg-bg-muted px-2.5 py-1">
            {dish.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-bg-muted px-2.5 py-1">
            <Flame className="h-3.5 w-3.5" aria-hidden />
            {dish.spiceLevel}
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
