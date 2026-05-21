export const PANTRY_OPTIONS = [
  { id: "potato", label: "Potato", emoji: "🥔" },
  { id: "tomato", label: "Tomato", emoji: "🍅" },
  { id: "onion", label: "Onion", emoji: "🧅" },
  { id: "rice", label: "Rice", emoji: "🍚" },
  { id: "paneer", label: "Paneer", emoji: "🧀" },
  { id: "dal", label: "Dal", emoji: "🫘" },
  { id: "egg", label: "Egg", emoji: "🥚" },
] as const;

/** Suggestions for manual input autocomplete */
export const PANTRY_SUGGESTIONS = [
  ...PANTRY_OPTIONS.map((o) => o.label),
  "Garlic",
  "Ginger",
  "Chilli",
  "Cumin",
  "Spinach",
  "Chicken",
  "Coconut",
  "Mustard oil",
  "Yogurt",
  "Peas",
] as const;

export const MAX_PANTRY = 2;

export function normalizePantryLabel(value: string) {
  return value.trim().toLowerCase();
}

export function titleCaseIngredient(value: string) {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

export function getPantryEmoji(label: string) {
  const match = PANTRY_OPTIONS.find(
    (o) => o.label.toLowerCase() === label.toLowerCase(),
  );
  return match?.emoji ?? "✨";
}
