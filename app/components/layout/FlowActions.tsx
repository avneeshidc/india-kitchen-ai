"use client";

import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useKitchen } from "@/app/context/kitchen-context";

type FlowActionsProps = {
  primaryHref?: string;
  primaryLabel?: string;
  primaryDisabled?: boolean;
  hint?: string;
  showStartOver?: boolean;
  /** When false, entire block is hidden (e.g. pantry before selection) */
  visible?: boolean;
  /** Only show Start over — for recipe listing / detail headers */
  startOverOnly?: boolean;
  /** Lighter layout when placed at page top (no top border) */
  compact?: boolean;
};

export function FlowActions({
  primaryHref,
  primaryLabel,
  primaryDisabled = false,
  hint,
  showStartOver = true,
  visible = true,
  startOverOnly = false,
  compact = false,
}: FlowActionsProps) {
  const { startOver } = useKitchen();

  const primaryClass =
    "inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-fg shadow-[var(--shadow-lg)] transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-40 sm:min-h-[52px] sm:flex-none sm:px-8";

  const secondaryClass =
    "inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl border border-border bg-bg-elevated px-5 py-3.5 text-sm font-semibold text-fg-muted transition-colors hover:border-border-strong hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:min-h-[52px] sm:flex-none";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={
            compact
              ? "mt-0 pt-0"
              : "mt-8 border-t border-border pt-6"
          }
        >
          {hint && (
            <p className="mb-4 text-center text-sm text-fg-subtle sm:text-left">
              {hint}
            </p>
          )}
          <div
            className={`flex gap-3 ${startOverOnly ? "justify-start" : "flex-col-reverse sm:flex-row sm:items-center sm:justify-end"}`}
          >
            {showStartOver && (
              <button type="button" onClick={startOver} className={secondaryClass}>
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden />
                Start over
              </button>
            )}
            {!startOverOnly && primaryHref && primaryLabel &&
              (primaryDisabled ? (
                <span className={primaryClass} aria-disabled>
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              ) : (
                <Link href={primaryHref} className={primaryClass}>
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
