
import type {
  Recipe,
  Ingredient,
  RecipeCategory,
  IngredientCategory,
} from "../../types/recipe";


export function matchesRecipe(recipe: Recipe, searchTerm: string): boolean {
    const searchInput = searchTerm.toLowerCase().trim();
    if (!searchInput) {
        return true;
    }

    return (
        recipe.name.toLowerCase().includes(searchInput) ||
        recipe.description.toLowerCase().includes(searchInput) ||
        recipe.ingredients.some((ingredient) =>
            ingredient.name.toLowerCase().includes(searchInput)
        )
    );
}

export function matchCategory(recipe: Recipe, category: RecipeCategory | "all"): boolean {
    if (category === "all") {
        return true;
    }

    return recipe.category === category;
}

const recipeCategories: RecipeCategory[] = [
  "chicken",
  "beef",
  "pasta",
  "vegetarian",
  "soup",
  "other",
];

const ingredientCategories: IngredientCategory[] = [
  "produce",
  "meat",
  "dairy",
  "pantry",
  "frozen",
  "bakery",
  "other",
];

function isIngredient(value: unknown): value is Ingredient {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const ingredient = value as Record<string, unknown>;

  return (
    typeof ingredient.id === "string" &&
    typeof ingredient.name === "string" &&
    typeof ingredient.quantity === "number" &&
    Number.isFinite(ingredient.quantity) &&
    typeof ingredient.unit === "string" &&
    typeof ingredient.category === "string" &&
    ingredientCategories.includes(
      ingredient.category as IngredientCategory
    )
  );
}

export function isRecipe(value: unknown): value is Recipe {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const recipe = value as Record<string, unknown>;

  return (
    typeof recipe.id === "string" &&
    typeof recipe.name === "string" &&
    typeof recipe.description === "string" &&
    (recipe.image === undefined || typeof recipe.image === "string") &&
    typeof recipe.prepTime === "number" &&
    Number.isFinite(recipe.prepTime) &&
    typeof recipe.cookTime === "number" &&
    Number.isFinite(recipe.cookTime) &&
    typeof recipe.servings === "number" &&
    Number.isFinite(recipe.servings) &&
    typeof recipe.category === "string" &&
    recipeCategories.includes(recipe.category as RecipeCategory) &&
    Array.isArray(recipe.ingredients) &&
    recipe.ingredients.every(isIngredient) &&
    Array.isArray(recipe.instructions) &&
    recipe.instructions.every(
      (instruction) => typeof instruction === "string"
    )
  );
}