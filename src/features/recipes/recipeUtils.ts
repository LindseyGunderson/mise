import type { Recipe, RecipeCategory } from '../../types/recipe';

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