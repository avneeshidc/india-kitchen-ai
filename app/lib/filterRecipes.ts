import type { Dish, StateRecipes } from "@/app/data/recipes";
import { stateMatchesPantry } from "@/app/lib/ingredient-match";

export type RecipeCard = {
  state: string;
  dish: Dish;
};

function normalize(name: string) {
  return name.trim().toLowerCase();
}

function matchesSelectedStates(groupState: string, selectedStates: string[]) {
  return selectedStates.some((s) => normalize(s) === normalize(groupState));
}

/**
 * Filter recipes for the listing page.
 * Uses generous pantry matching + selected state filter.
 */
export function filterRecipeCards(
  recipeGroups: StateRecipes[],
  pantryIngredients: string[],
  selectedStates: string[],
): RecipeCard[] {
  return recipeGroups
    .filter(
      (group) =>
        stateMatchesPantry(group, pantryIngredients) &&
        matchesSelectedStates(group.state, selectedStates),
    )
    .flatMap((group) =>
      group.dishes.map((dish) => ({ state: group.state, dish })),
    );
}
