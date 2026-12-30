import type { RecipeCategory, IngredientCategory } from "../../types/recipe";

export const recipeCategories: string[] = [
    "all",
    "chicken",
    "beef",
    "pasta",
    "vegetarian",
    "soup",
    "other"
];

export const recipeFormCategories: RecipeCategory[] = [
  "chicken",
  "beef",
  "pasta",
  "vegetarian",
  "soup",
  "other",
];

export const ingredientCategories: {
  value: IngredientCategory;
  label: string;
}[] = [
  { value: "produce", label: "Produce" },
  { value: "meat", label: "Meat & Protein" },
  { value: "dairy", label: "Dairy" },
  { value: "pantry", label: "Pantry" },
  { value: "frozen", label: "Frozen" },
  { value: "bakery", label: "Bakery" },
  { value: "other", label: "Other" },
];