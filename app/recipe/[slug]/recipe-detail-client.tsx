"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Eye,
  Flame,
  ListOrdered,
  ShoppingBasket,
  Users,
} from "lucide-react";
import { TopBar } from "@/app/components/layout/TopBar";
import { FlowActions } from "@/app/components/layout/FlowActions";
import type { Dish } from "@/app/data/recipes";
import { useRequirePantry } from "@/app/hooks/use-route-guard";

type Props = {
  state: string;
  dish: Dish;
};

export function RecipeDetailClient({ state, dish }: Props) {
  const { ready } = useRequirePantry();

  if (!ready) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-fg-muted">
        Loading…
      </div>
    );
  }

  return (
    <>
      <TopBar />

      <main className="mx-auto max-w-2xl px-4 pb-16 pt-4 sm:px-6">
        <FlowActions visible compact startOverOnly showStartOver />

        <Link
          href="/recipes"
          className="mb-6 mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to recipes
        </Link>

          {/* Hero */}
          <div className="overflow-hidden rounded-3xl border border-border bg-bg-muted shadow-[var(--shadow-lg)]">
            <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 bg-gradient-to-br from-bg-muted via-accent-soft to-bg-elevated sm:aspect-[2/1]">
              <motion.span
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="text-6xl sm:text-7xl"
                aria-hidden
              >
                {dish.emoji}
              </motion.span>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
                {state}
              </p>
            </div>
          </div>

          <header className="mt-8">
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {dish.name}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium text-fg-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-3 py-1.5">
                <Clock className="h-4 w-4 text-accent" aria-hidden />
                {dish.time}
              </span>
              <span className="rounded-full border border-border bg-bg-elevated px-3 py-1.5">
                {dish.difficulty}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-3 py-1.5">
                <Flame className="h-4 w-4 text-accent" aria-hidden />
                {dish.spiceLevel} spice
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-3 py-1.5">
                <Users className="h-4 w-4 text-accent" aria-hidden />
                Serves {dish.servings}
              </span>
            </div>
          </header>

          {/* Ingredients */}
          <section className="mt-10" aria-labelledby="ingredients-heading">
            <h2
              id="ingredients-heading"
              className="flex items-center gap-2 text-lg font-semibold text-fg"
            >
              <ShoppingBasket className="h-5 w-5 text-accent" aria-hidden />
              Ingredients
            </h2>
            <ul className="mt-4 space-y-2">
              {dish.ingredients.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.03 }}
                  className="rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm text-fg-muted"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </section>

          {/* Instructions */}
          <section className="mt-10" aria-labelledby="steps-heading">
            <h2
              id="steps-heading"
              className="flex items-center gap-2 text-lg font-semibold text-fg"
            >
              <ListOrdered className="h-5 w-5 text-accent" aria-hidden />
              Let&apos;s cook — step by step
            </h2>
            <p className="mt-2 text-sm text-fg-subtle">
              Written for beginners. Look for the 👀 cues to know you&apos;re on
              track.
            </p>
            <ol className="mt-6 space-y-4">
              {dish.instructions.map((step, i) => (
                <motion.li
                  key={`${i}-${step.text.slice(0, 20)}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.04 }}
                  className="rounded-2xl border border-border bg-bg-elevated p-4 sm:p-5"
                >
                  <div className="flex gap-4">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-fg"
                      aria-hidden
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-relaxed text-fg sm:text-base">
                        {step.text}
                      </p>
                      {step.cue && (
                        <p className="mt-3 flex gap-2 rounded-xl bg-accent-soft px-3 py-2.5 text-sm text-fg-muted">
                          <Eye
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden
                          />
                          <span>
                            <span className="font-semibold text-fg">Look for: </span>
                            {step.cue}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>
          </section>
      </main>
    </>
  );
}
