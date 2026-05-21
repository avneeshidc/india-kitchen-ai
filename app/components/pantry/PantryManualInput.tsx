"use client";

import { useCallback, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Search, X } from "lucide-react";
import { useKitchen } from "@/app/context/kitchen-context";
import {
  MAX_PANTRY,
  PANTRY_SUGGESTIONS,
  getPantryEmoji,
  normalizePantryLabel,
  titleCaseIngredient,
} from "@/app/lib/pantry";

export function PantryManualInput() {
  const { ingredients, addIngredient, removeIngredient } = useKitchen();
  const inputId = useId();
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState<string | null>(null);

  const atLimit = ingredients.length >= MAX_PANTRY;

  const suggestions = useMemo(() => {
    const q = normalizePantryLabel(draft);
    if (!q) return PANTRY_SUGGESTIONS.slice(0, 6);
    return PANTRY_SUGGESTIONS.filter(
      (s) =>
        normalizePantryLabel(s).includes(q) &&
        !ingredients.some((i) => normalizePantryLabel(i) === normalizePantryLabel(s)),
    ).slice(0, 6);
  }, [draft, ingredients]);

  const tryAdd = useCallback(
    (raw: string) => {
      const formatted = titleCaseIngredient(raw);
      if (!formatted) return;

      const exists = ingredients.some(
        (i) => normalizePantryLabel(i) === normalizePantryLabel(formatted),
      );
      if (exists) {
        setHint(`"${formatted}" is already in your pantry`);
        setTimeout(() => setHint(null), 2400);
        return;
      }
      if (atLimit) {
        setHint("Remove an ingredient to add another");
        setTimeout(() => setHint(null), 2400);
        return;
      }

      const added = addIngredient(formatted);
      if (added) {
        setDraft("");
        setOpen(false);
        setHint(null);
        inputRef.current?.focus();
      }
    },
    [addIngredient, atLimit, ingredients],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    tryAdd(draft);
  };

  return (
    <div className="mt-8">
      <p className="text-sm font-medium text-fg-muted">Or type your own</p>

      {/* Selected chips — cards + manual */}
      {ingredients.length > 0 && (
        <ul
          className="mt-3 flex flex-wrap gap-2"
          aria-label="Selected ingredients"
        >
          <AnimatePresence mode="popLayout">
            {ingredients.map((name) => (
              <motion.li
                key={name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft py-2 pl-3 pr-2 text-sm font-semibold text-fg"
              >
                <span aria-hidden>{getPantryEmoji(name)}</span>
                {name}
                <button
                  type="button"
                  onClick={() => removeIngredient(name)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-fg-muted transition-colors hover:bg-bg-elevated hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label={`Remove ${name}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <form onSubmit={onSubmit} className="relative mt-4">
        <label htmlFor={inputId} className="sr-only">
          Add ingredient manually
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-subtle"
          aria-hidden
        />
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          value={draft}
          disabled={atLimit}
          onChange={(e) => {
            setDraft(e.target.value);
            setOpen(true);
            setHint(null);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder={
            atLimit ? "Pantry full — remove one to edit" : "e.g. garlic, spinach…"
          }
          autoComplete="off"
          role="combobox"
          aria-expanded={open && suggestions.length > 0}
          aria-controls={listboxId}
          className="w-full rounded-2xl border border-border bg-bg-elevated py-3.5 pr-14 pl-12 text-base text-fg shadow-[var(--shadow)] outline-none transition-colors placeholder:text-fg-subtle focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-50 sm:py-4"
        />
        <button
          type="submit"
          disabled={atLimit || !draft.trim()}
          className="absolute right-2 top-1/2 flex h-10 w-10 min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-xl bg-accent text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Add ingredient"
        >
          <Plus className="h-5 w-5" />
        </button>

        {open && suggestions.length > 0 && !atLimit && (
          <ul
            id={listboxId}
            role="listbox"
            className="absolute z-20 mt-2 max-h-48 w-full overflow-auto rounded-2xl border border-border bg-bg-elevated py-1 shadow-[var(--shadow-lg)]"
          >
            {suggestions.map((s) => (
              <li key={s} role="option">
                <button
                  type="button"
                  className="flex w-full min-h-[44px] items-center gap-2 px-4 py-2.5 text-left text-sm text-fg transition-colors hover:bg-bg-muted focus-visible:bg-bg-muted focus-visible:outline-none"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => tryAdd(s)}
                >
                  <span aria-hidden>{getPantryEmoji(s)}</span>
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>

      {hint && (
        <p className="mt-2 text-sm font-medium text-accent" role="status">
          {hint}
        </p>
      )}
    </div>
  );
}
