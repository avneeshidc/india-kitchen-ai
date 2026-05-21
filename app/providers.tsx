"use client";

import { KitchenProvider } from "@/app/context/kitchen-context";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return <KitchenProvider>{children}</KitchenProvider>;
}
