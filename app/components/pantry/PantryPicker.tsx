"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useKitchen } from "@/app/context/kitchen-context";
import { MAX_PANTRY, PANTRY_OPTIONS } from "@/app/lib/pantry";

export function PantryPicker() {
  const { ingredients, toggleIngredient } = useKitchen();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      {PANTRY_OPTIONS.map((option, index) => {
        const selected = ingredients.some(
          (i) => i.toLowerCase() === option.label.toLowerCase(),
        );
        const atLimit = ingredients.length >= MAX_PANTRY && !selected;

        return (
          <motion.button
            key={option.id}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.3 }}
            whileTap={{ scale: 0.98 }}
            disabled={atLimit}
            onClick={() => toggleIngredient(option.label)}
            aria-pressed={selected}
            className={`relative flex min-h-[5.5rem] flex-col items-center justify-center gap-2 rounded-2xl border-2 px-3 py-4 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:scale-[0.98] sm:min-h-[7rem] sm:px-4 sm:py-5 ${
              selected
                ? "border-accent bg-accent-soft shadow-[var(--shadow)]"
                : atLimit
                  ? "cursor-not-allowed border-border bg-bg-muted opacity-50"
                  : "border-border bg-bg-elevated hover:border-border-strong hover:shadow-[var(--shadow)]"
            }`}
          >
            {selected && (
              <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-fg">
                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
              </span>
            )}
            <span className="text-3xl sm:text-4xl" aria-hidden>
              {option.emoji}
            </span>
            <span className="text-sm font-semibold text-fg">{option.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
