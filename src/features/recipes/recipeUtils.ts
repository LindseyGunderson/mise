import type { Recipe, RecipeCategory } from '../../types/recipe';

export function matchesRecipe(recipe: Recipe, searchTerm: string): boolean {
  // Your logic here
  const searchInput = searchTerm.toLowerCase();
    if (!searchInput.trim()) {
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