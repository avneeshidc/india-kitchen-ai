import type { StateRecipes } from "@/app/data/recipes";
import { normalizePantryLabel } from "@/app/lib/pantry";

/** Keywords that count as a match inside dish ingredient lines */
const PANTRY_KEYWORDS: Record<string, string[]> = {
  potato: ["potato", "aloo", "potatoes"],
  tomato: ["tomato", "tomatoes"],
  onion: ["onion", "onions"],
  rice: ["rice", "chawal"],
  paneer: ["paneer"],
  dal: ["dal", "lentil", "lentils"],
  egg: ["egg", "eggs"],
  garlic: ["garlic"],
  ginger: ["ginger"],
  chilli: ["chilli", "chili", "mirch"],
  cumin: ["cumin", "jeera"],
  spinach: ["spinach", "palak"],
  chicken: ["chicken", "murgh"],
  coconut: ["coconut", "nariyal"],
  peas: ["peas", "matar"],
  yogurt: ["yogurt", "curd", "dahi"],
};

/** States strongly associated with a pantry hero ingredient */
const HERO_BY_PANTRY: Record<string, string[]> = {
  potato: ["punjab"],
  onion: ["punjab", "kerala"],
  egg: ["kerala"],
};

/** Pantry items commonly paired — matching state tags still qualifies */
const COMPLEMENTARY: Record<string, string[]> = {
  potato: ["onion", "tomato", "peas"],
  onion: ["potato", "tomato", "egg", "ginger", "garlic"],
  tomato: ["onion", "potato", "ginger", "garlic"],
  egg: ["onion", "tomato", "ginger"],
  rice: ["dal", "onion"],
  dal: ["rice", "onion", "tomato"],
  paneer: ["onion", "tomato", "spinach"],
};

function expandPantryItem(item: string): string[] {
  const key = normalizePantryLabel(item);
  return PANTRY_KEYWORDS[key] ?? [key];
}

function lineMentionsPantry(line: string, expanded: string[]) {
  const normalized = normalizePantryLabel(line);
  return expanded.some((kw) => normalized.includes(kw));
}

/**
 * Generous pantry matching — exploratory, not strict.
 * Matches when ingredients are direct, featured in dishes, regionally associated, or complementary.
 */
export function stateMatchesPantry(
  group: StateRecipes,
  pantry: string[],
): boolean {
  if (pantry.length === 0) return true;

  const expanded = pantry.flatMap(expandPantryItem);
  const pantryKeys = new Set(pantry.map(normalizePantryLabel));
  const groupTags = group.ingredients.map(normalizePantryLabel);

  // 1. Direct overlap on state pantry tags
  if (groupTags.some((tag) => pantryKeys.has(tag))) return true;

  // 2. Expanded keyword overlap on state tags (e.g. "aloo" ↔ potato)
  if (groupTags.some((tag) => expanded.some((kw) => tag.includes(kw) || kw.includes(tag))))
    return true;

  // 3. Featured in any dish shopping list
  for (const dish of group.dishes) {
    for (const line of dish.ingredients) {
      if (lineMentionsPantry(line, expanded)) return true;
    }
  }

  // 4. Regional hero association
  const stateKey = normalizePantryLabel(group.state);
  for (const item of pantry) {
    const heroes = HERO_BY_PANTRY[normalizePantryLabel(item)] ?? [];
    if (heroes.some((h) => stateKey.includes(h))) return true;
  }

  // 5. Complementary — state uses ingredients often paired with pantry
  for (const item of pantry) {
    const comps = COMPLEMENTARY[normalizePantryLabel(item)] ?? [];
    if (groupTags.some((tag) => comps.includes(tag))) return true;
  }

  return false;
}
