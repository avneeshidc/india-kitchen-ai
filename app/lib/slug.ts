/** URL-safe slug from dish name (unique across our dataset) */
export function recipeSlug(_state: string, dishName: string) {
  return dishName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
