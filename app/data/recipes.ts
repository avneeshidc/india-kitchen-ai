import { recipeSlug } from "@/app/lib/slug";

export type InstructionStep = {
  text: string;
  /** Beginner visual cue — what success looks like */
  cue?: string;
};

export type Dish = {
  slug: string;
  name: string;
  time: string;
  difficulty: string;
  spiceLevel: string;
  servings: string;
  emoji: string;
  ingredients: string[];
  instructions: InstructionStep[];
};

export type StateRecipes = {
  state: string;
  ingredients: string[];
  dishes: Dish[];
};

function dish(
  state: string,
  partial: Omit<Dish, "slug"> & { name: string },
): Dish {
  return { ...partial, slug: recipeSlug(state, partial.name) };
}

export const recipes: StateRecipes[] = [
  {
    state: "Punjab",
    ingredients: ["potato", "onion"],
    dishes: [
      dish("Punjab", {
        name: "Aloo Curry",
        time: "20 mins",
        difficulty: "Easy",
        spiceLevel: "Medium",
        servings: "4",
        emoji: "🥔",
        ingredients: [
          "3 medium potatoes, cubed",
          "1 large onion, sliced",
          "2 tomatoes, chopped",
          "1 tsp ginger-garlic paste",
          "½ tsp turmeric",
          "1 tsp coriander powder",
          "½ tsp garam masala",
          "2 tbsp oil",
          "Salt to taste",
          "Fresh coriander for garnish",
        ],
        instructions: [
          {
            text: "Wash the potatoes and cut them into medium cubes.",
          },
          {
            text: "Heat oil in a pan on medium flame.",
            cue: "Oil should shimmer and look thin — not smoky.",
          },
          {
            text: "Add sliced onions. Stir slowly until soft.",
            cue: "Onions should look light golden brown, not white or dark black.",
          },
          {
            text: "Add ginger-garlic paste and tomatoes. Cook until tomatoes turn soft and mushy.",
          },
          {
            text: "Add turmeric, coriander powder, and a splash of water so spices do not burn.",
          },
          {
            text: "Add potato cubes and salt. Mix so every potato gets coated.",
          },
          {
            text: "Pour water to barely cover potatoes. Cover with a lid and cook 12–15 minutes.",
          },
          {
            text: "Poke a potato with a fork or spoon.",
            cue: "Potatoes should break easily — that means they are done.",
          },
          {
            text: "Sprinkle garam masala and fresh coriander. Serve hot with roti or rice.",
          },
        ],
      }),
      dish("Punjab", {
        name: "Masala Aloo Fry",
        time: "30 mins",
        difficulty: "Medium",
        spiceLevel: "High",
        servings: "3",
        emoji: "🌶️",
        ingredients: [
          "4 potatoes, boiled and cubed",
          "1 onion, finely chopped",
          "2 green chillies, slit",
          "1 tsp cumin seeds",
          "½ tsp red chilli powder",
          "½ tsp amchur",
          "½ tsp kasuri methi",
          "3 tbsp oil",
          "Salt to taste",
        ],
        instructions: [
          {
            text: "Boil potatoes until a fork goes in easily. Peel when cool enough to touch.",
            cue: "Potatoes should feel soft like a ripe banana — not hard in the middle.",
          },
          { text: "Cut potatoes into bite-sized cubes." },
          {
            text: "Heat oil. Add cumin seeds and wait until they crackle and dance.",
            cue: "You should hear small pops — that means the oil is ready.",
          },
          {
            text: "Add onions and green chillies. Cook until soft and slightly golden.",
            cue: "Onions should look light brown and smell sweet, not raw.",
          },
          { text: "Add potato cubes and salt. Mix gently so cubes stay whole." },
          {
            text: "Sprinkle chilli powder and amchur. Pan-fry on medium-high, turning carefully.",
            cue: "Edges should turn crispy and golden — like tiny golden jackets.",
          },
          {
            text: "Crush kasuri methi in your palms and sprinkle on top. Serve hot.",
          },
        ],
      }),
    ],
  },
  {
    state: "Kerala",
    ingredients: ["egg", "onion"],
    dishes: [
      dish("Kerala", {
        name: "Kerala Egg Roast",
        time: "25 mins",
        difficulty: "Easy",
        spiceLevel: "Medium",
        servings: "4",
        emoji: "🥚",
        ingredients: [
          "4 hard-boiled eggs",
          "2 onions, thinly sliced",
          "2 tomatoes, chopped",
          "1 tbsp ginger-garlic paste",
          "1 tsp Kashmiri chilli powder",
          "½ tsp turmeric",
          "½ tsp black pepper",
          "10 curry leaves",
          "2 tbsp coconut oil",
          "Salt to taste",
        ],
        instructions: [
          {
            text: "Boil eggs until fully cooked. Peel carefully.",
            cue: "Yolk should be firm yellow — not runny in the middle.",
          },
          { text: "Make small cuts on each egg so masala can go inside." },
          {
            text: "Heat coconut oil in a pan.",
            cue: "Oil should look clear and shiny when hot.",
          },
          {
            text: "Fry eggs until light golden spots appear. Set aside.",
          },
          {
            text: "In the same pan, cook onions with curry leaves until deep brown.",
            cue: "Onions should look dark golden and very soft — this makes the roast tasty.",
          },
          { text: "Add ginger-garlic paste and tomatoes. Cook until mushy." },
          { text: "Add chilli powder, turmeric, pepper, and salt." },
          {
            text: "Return eggs to the pan and coat in masala. Simmer 5 minutes.",
            cue: "Eggs should be wrapped in thick, dark masala like a cozy blanket.",
          },
          { text: "Serve hot with appam or parotta." },
        ],
      }),
    ],
  },
];

/** Find a dish by its URL slug across all states */
export function findRecipeBySlug(slug: string) {
  for (const group of recipes) {
    const dish = group.dishes.find((d) => d.slug === slug);
    if (dish) return { state: group.state, dish };
  }
  return null;
}

export function allRecipeSlugs() {
  return recipes.flatMap((g) => g.dishes.map((d) => d.slug));
}
