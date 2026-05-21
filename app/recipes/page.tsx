"use client";

import { useMemo } from "react";
import { TopBar } from "@/app/components/layout/TopBar";
import { FlowActions } from "@/app/components/layout/FlowActions";
import { RecipeCard } from "@/app/components/recipes/RecipeCard";
import { recipes } from "@/app/data/recipes";
import { filterRecipeCards } from "@/app/lib/filterRecipes";
import { useKitchen } from "@/app/context/kitchen-context";
import { useRequirePantry, useRequireStates } from "@/app/hooks/use-route-guard";

export default function RecipesPage() {
  const { ready: pantryReady, ingredients } = useRequirePantry();
  const { ready: statesReady, selectedStates } = useRequireStates();

  const cards = useMemo(
    () => filterRecipeCards(recipes, ingredients, selectedStates),
    [ingredients, selectedStates],
  );

  if (!pantryReady || !statesReady) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-fg-muted">
        Loading…
      </div>
    );
  }

  return (
    <>
      <TopBar />

      <main className="mx-auto max-w-5xl px-4 pb-12 pt-6 sm:px-6 sm:pt-10">
        <FlowActions visible compact startOverOnly showStartOver />

        <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
          Step 3 of 3
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          Your matches
        </h1>
        <p className="mt-3 max-w-lg text-fg-muted">
          {cards.length > 0
            ? `${cards.length} dish${cards.length > 1 ? "es" : ""} inspired by your pantry and chosen states.`
            : "No dishes match yet — try different states or start over."}
        </p>

        {cards.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {cards.map((card, index) => (
              <RecipeCard key={card.dish.slug} card={card} index={index} />
            ))}
          </div>
        ) : (
          <div className="mt-16 rounded-2xl border border-dashed border-border bg-bg-muted px-6 py-12 text-center">
            <p className="text-fg-muted">
              Try Punjab or Kerala with potato, onion, or egg in your pantry.
            </p>
          </div>
        )}
      </main>
    </>
  );
}
