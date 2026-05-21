"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  MAX_PANTRY,
  titleCaseIngredient,
} from "@/app/lib/pantry";

const SESSION_KEY = "india-kitchen-session";
const THEME_KEY = "india-kitchen-theme";

export const MAX_STATES = 3;
export const MIN_STATES = 1;

type Session = {
  ingredients: string[];
  selectedStates: string[];
};

type Theme = "light" | "dark";

type KitchenContextValue = {
  ingredients: string[];
  setIngredients: (items: string[]) => void;
  toggleIngredient: (label: string) => void;
  addIngredient: (raw: string) => boolean;
  removeIngredient: (label: string) => void;
  selectedStates: string[];
  toggleState: (state: string) => void;
  theme: Theme;
  toggleTheme: () => void;
  startOver: () => void;
  hydrated: boolean;
};

const KitchenContext = createContext<KitchenContextValue | null>(null);

function readSession(): Session {
  if (typeof window === "undefined") {
    return { ingredients: [], selectedStates: [] };
  }
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return { ingredients: [], selectedStates: [] };
    return JSON.parse(raw) as Session;
  } catch {
    return { ingredients: [], selectedStates: [] };
  }
}

function readTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem(THEME_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function KitchenProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [ingredients, setIngredientsState] = useState<string[]>([]);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const session = readSession();
    setIngredientsState(session.ingredients);
    setSelectedStates(session.selectedStates);
    const t = readTheme();
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const session: Session = { ingredients, selectedStates };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }, [ingredients, selectedStates, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme, hydrated]);

  const setIngredients = useCallback((items: string[]) => {
    setIngredientsState(items.slice(0, MAX_PANTRY));
  }, []);

  const toggleIngredient = useCallback((label: string) => {
    setIngredientsState((prev) => {
      const key = label.toLowerCase();
      const exists = prev.some((i) => i.toLowerCase() === key);
      if (exists) return prev.filter((i) => i.toLowerCase() !== key);
      if (prev.length >= MAX_PANTRY) return prev;
      return [...prev, titleCaseIngredient(label)];
    });
  }, []);

  const addIngredient = useCallback((raw: string) => {
    const formatted = titleCaseIngredient(raw);
    if (!formatted) return false;

    let added = false;
    setIngredientsState((prev) => {
      const key = formatted.toLowerCase();
      if (prev.some((i) => i.toLowerCase() === key)) return prev;
      if (prev.length >= MAX_PANTRY) return prev;
      added = true;
      return [...prev, formatted];
    });
    return added;
  }, []);

  const removeIngredient = useCallback((label: string) => {
    const key = label.toLowerCase();
    setIngredientsState((prev) => prev.filter((i) => i.toLowerCase() !== key));
  }, []);

  const toggleState = useCallback((state: string) => {
    setSelectedStates((prev) => {
      const exists = prev.includes(state);
      if (exists) return prev.filter((s) => s !== state);
      if (prev.length >= MAX_STATES) return prev;
      return [...prev, state];
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  const startOver = useCallback(() => {
    setIngredientsState([]);
    setSelectedStates([]);
    localStorage.removeItem(SESSION_KEY);
    router.push("/");
  }, [router]);

  const value = useMemo(
    () => ({
      ingredients,
      setIngredients,
      toggleIngredient,
      addIngredient,
      removeIngredient,
      selectedStates,
      toggleState,
      theme,
      toggleTheme,
      startOver,
      hydrated,
    }),
    [
      ingredients,
      setIngredients,
      toggleIngredient,
      addIngredient,
      removeIngredient,
      selectedStates,
      toggleState,
      theme,
      toggleTheme,
      startOver,
      hydrated,
    ],
  );

  return (
    <KitchenContext.Provider value={value}>{children}</KitchenContext.Provider>
  );
}

export function useKitchen() {
  const ctx = useContext(KitchenContext);
  if (!ctx) throw new Error("useKitchen must be used within KitchenProvider");
  return ctx;
}
