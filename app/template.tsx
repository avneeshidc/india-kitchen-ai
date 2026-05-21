"use client";

import { PageTransition } from "@/app/components/layout/PageTransition";
import type { ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
