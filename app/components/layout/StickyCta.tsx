"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type StickyCtaProps = {
  visible: boolean;
  href: string;
  label: string;
  hint?: string;
  disabled?: boolean;
  onClick?: () => void;
  children?: ReactNode;
};

export function StickyCta({
  visible,
  href,
  label,
  hint,
  disabled,
  onClick,
}: StickyCtaProps) {
  const className =
    "flex w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-fg shadow-[var(--shadow-lg)] transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-40";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg/95 px-4 py-4 backdrop-blur-md sm:px-6"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-2">
            {hint && (
              <p className="text-center text-xs text-fg-subtle">{hint}</p>
            )}
            {disabled ? (
              <span className={className} aria-disabled>
                {label}
                <ArrowRight className="h-4 w-4" />
              </span>
            ) : onClick ? (
              <button type="button" onClick={onClick} className={className}>
                {label}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link href={href} className={className}>
                {label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
