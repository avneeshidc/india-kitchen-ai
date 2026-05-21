"use client";

import { TopBar } from "@/app/components/layout/TopBar";
import { FlowActions } from "@/app/components/layout/FlowActions";
import { IndiaMap } from "@/app/components/map/IndiaMap";
import {
  useKitchen,
  MIN_STATES,
  MAX_STATES,
} from "@/app/context/kitchen-context";
import { useRequirePantry } from "@/app/hooks/use-route-guard";
import { AnimatePresence, motion } from "framer-motion";

export default function StatesPage() {
  const { ready } = useRequirePantry();
  const { selectedStates } = useKitchen();
  const canContinue = selectedStates.length >= MIN_STATES;

  if (!ready) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-fg-muted">
        Loading…
      </div>
    );
  }

  const hint =
    selectedStates.length === 0
      ? `Select 1–${MAX_STATES} states on the map`
      : selectedStates.length < MAX_STATES
        ? `${selectedStates.length} of up to ${MAX_STATES} selected — add more or continue`
        : `${MAX_STATES} states selected — ready for recipes`;

  return (
    <div className="flex min-h-dvh flex-col">
      <TopBar />

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 sm:px-6 lg:max-w-5xl">
        <div className="shrink-0 py-5 sm:py-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
            Step 2 of 3
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Where should we cook?
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-fg-muted sm:text-base">
            Choose {MIN_STATES}–{MAX_STATES} states. Tap to select; tap again to
            deselect.
          </p>

          <AnimatePresence mode="popLayout">
            {selectedStates.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 flex flex-wrap gap-2"
              >
                {selectedStates.map((state) => (
                  <span
                    key={state}
                    className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent"
                  >
                    {state}
                  </span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Taller map area — full India visible, mobile-first */}
        <div className="relative min-h-[min(72dvh,820px)] flex-1 sm:min-h-[min(68dvh,880px)] md:landscape:min-h-[min(85dvh,720px)]">
          <div className="absolute inset-0 overflow-hidden rounded-2xl border-2 border-border-strong bg-bg-muted shadow-[var(--shadow-lg)]">
            <IndiaMap />
          </div>
        </div>

        <FlowActions
          visible
          primaryHref="/recipes"
          primaryLabel="View recipes"
          hint={hint}
          primaryDisabled={!canContinue}
          showStartOver
        />
      </div>
    </div>
  );
}
