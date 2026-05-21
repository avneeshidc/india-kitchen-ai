"use client";

import { TopBar } from "@/app/components/layout/TopBar";
import { FlowActions } from "@/app/components/layout/FlowActions";
import { PantryPicker } from "@/app/components/pantry/PantryPicker";
import { PantryManualInput } from "@/app/components/pantry/PantryManualInput";
import { useKitchen } from "@/app/context/kitchen-context";
import { MAX_PANTRY } from "@/app/lib/pantry";

export default function PantryPage() {
  const { ingredients } = useKitchen();
  const canContinue = ingredients.length >= 1;

  return (
    <>
      <TopBar />

      <main className="mx-auto max-w-2xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
          Step 1 of 3
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          What&apos;s in your kitchen?
        </h1>
        <p className="mt-3 max-w-md text-base leading-relaxed text-fg-muted">
          Tap illustrated ingredients or type your own — up to {MAX_PANTRY}{" "}
          items for your journey.
        </p>

        <p className="mt-8 text-sm font-medium text-fg-muted">
          {ingredients.length}/{MAX_PANTRY} selected
        </p>

        <div className="mt-4">
          <PantryPicker />
        </div>

        <PantryManualInput />

        <FlowActions
          visible={canContinue}
          primaryHref="/states"
          primaryLabel="Continue"
          hint="Next you&apos;ll pick states on the map"
          showStartOver={false}
        />
      </main>
    </>
  );
}
