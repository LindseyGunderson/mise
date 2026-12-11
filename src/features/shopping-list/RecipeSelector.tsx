import type { Recipe } from "../../types/recipe";

export interface RecipeSelectorProps {
  recipes: Recipe[];
  favoriteIds: string[];
  selectedRecipeIds: string[];
  onToggleRecipe: (recipeId: string) => void;
  onGenerate: () => void;
}

export function RecipeSelector({
  recipes,
  favoriteIds,
  selectedRecipeIds,
  onToggleRecipe,
  onGenerate,
}: RecipeSelectorProps) {
  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Plan your meals
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Select the recipes you'd like to include in your shopping list.
        </p>
      </div>
      <div className="text-right mb-4">
        <button
            type="button"
            onClick={onGenerate}
            disabled={selectedRecipeIds.length === 0}
            className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
            Generate Shopping List ({selectedRecipeIds.length})
        </button>
      </div>
            
        <div className="grid gap-3 sm:grid-cols-2">
          {recipes.map((recipe) => {
            const isSelected = selectedRecipeIds.includes(recipe.id);

            return (
              <label
                key={recipe.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  isSelected
                    ? "border-gray-900 bg-gray-50"
                    : "border-gray-200 bg-white hover:border-gray-400"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => onToggleRecipe(recipe.id)}
                  className="mt-1 size-4 accent-gray-900"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-medium text-gray-900">{recipe.name}</h3>

                  {favoriteIds.includes(recipe.id) && (
                    <span className="text-xs font-medium text-green-600">
                        Favorite
                    </span>
                  )}

                  <p className="mt-1 text-sm text-gray-500">
                    {recipe.description}
                  </p>

                  <p className="mt-3 text-xs font-medium text-gray-400">
                    {recipe.prepTime + recipe.cookTime} min
                  </p>
                </div>
              </label>
            );
          })}
        </div>
    </div>
  );
}
