"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useKitchen } from "@/app/context/kitchen-context";
import { MIN_STATES } from "@/app/context/kitchen-context";

export function useRequirePantry(redirectTo = "/") {
  const { ingredients, hydrated } = useKitchen();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;
    if (ingredients.length === 0) router.replace(redirectTo);
  }, [hydrated, ingredients.length, router, redirectTo]);

  return { ready: hydrated && ingredients.length > 0, ingredients };
}

export function useRequireStates(redirectTo = "/states") {
  const { selectedStates, hydrated } = useKitchen();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;
    if (selectedStates.length < MIN_STATES) router.replace(redirectTo);
  }, [hydrated, selectedStates.length, router, redirectTo]);

  return {
    ready: hydrated && selectedStates.length >= MIN_STATES,
    selectedStates,
  };
}
