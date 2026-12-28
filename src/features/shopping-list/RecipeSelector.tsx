import type { Recipe } from "../../types/recipe";
import {
  combineIngredients,
  groupIngredientsByCategory,
  formatQuantity,
} from "./shoppingListUtils";
import { useState } from "react";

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
  const selectedRecipes = recipes.filter((recipe) =>
    selectedRecipeIds.includes(recipe.id),
  );

  const selectedIngredients = selectedRecipes.flatMap(
    (recipe) => recipe.ingredients,
  );

  const combinedIngredients = combineIngredients(selectedIngredients);

  const ingredientsByCategory = groupIngredientsByCategory(combinedIngredients);

  const categoryOrder = ["Produce", "Meat & Protein", "Dairy", "Pantry"];

  const sortedCategories = Object.entries(ingredientsByCategory)
    .filter(([_, ingredients]) => ingredients.length > 0)
    .sort(([a], [b]) => {
      const aIndex = categoryOrder.indexOf(a);
      const bIndex = categoryOrder.indexOf(b);

      return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
    });

    const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

    const toggleCategory = (category: string) => {
      setExpandedCategories((current) =>
        current.includes(category)
          ? current.filter((item) => item !== category)
          : [...current, category],
      );
    };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
      <header className="mb-8">
        <h1 className="text-4xl font-semibold tracking-tight text-[#183C2B] md:text-5xl">
          Plan your meals
        </h1>
        <p className="mt-2 text-[#183C2B]/65">
          Choose your recipes and build your shopping list.
        </p>
      </header>

      <div
        className="
        grid grid-cols-1 gap-8
        lg:grid-cols-[minmax(0,1.8fr)_minmax(300px,1fr)]
        lg:gap-10
      "
      >
        <section>
          <div className="flex flex-col gap-3">
            {recipes.map((recipe) => {
              const isSelected = selectedRecipeIds.includes(recipe.id);
              const isFavorite = favoriteIds.includes(recipe.id);

              return (
                <label
                  key={recipe.id}
                  className={`
                  group flex cursor-pointer
                  items-center gap-3
                  rounded-xl border p-3
                  transition-all duration-200
                  sm:gap-4 sm:p-4
                  ${
                    isSelected
                      ? "border-[#183C2B]/50 bg-[#DCE5D8]/40"
                      : "border-[#183C2B]/10 bg-[#F8F5EF] hover:border-[#183C2B]/35"
                  }
                `}
                >
                  <div
                    className="
                      h-24 w-24 shrink-0
                      overflow-hidden p-1 rounded-2xl border border-[#183C2B]/40
                      bg-white
                      sm:h-28 sm:w-32
                    "
                  >
                    {recipe.image ? (
                      <img
                        src={recipe.image}
                        alt=""
                        className="
                        h-full w-full object-cover rounded-xl border border-[#183C2B]/40 
                        transition-transform duration-300
                        group-hover:scale-105
                      "
                      />
                    ) : (
                      <div
                        className="
                        flex h-full w-full
                        rounded-xl border border-[#183C2B]/20
                        items-center justify-center
                        text-[#355541]
                      "
                      >
                        <span className="text-xl">mise.</span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div
                      className="
                        flex flex-col items-start
                        gap-2
                      "
                    >
                      {isFavorite && (
                        <span
                          className="
                          text-xs font-medium text-[#C94E27]
                        "
                        >
                          Favourited
                        </span>
                      )}
                      <h3
                        className="
                          text-lg font-semibold
                          leading-tight text-[#183C2B]
                          sm:text-xl
                        "
                      >
                        {recipe.name}
                      </h3>
                    </div>

                    <p
                      className="
                        mt-1 hidden text-sm
                        leading-relaxed text-[#183C2B]/65
                        sm:block
                      "
                    >
                      {recipe.description}
                    </p>

                    <p
                      className="
                        mt-2 text-xs font-medium
                        text-[#183C2B]/60
                      "
                    >
                      {recipe.prepTime + recipe.cookTime} min
                    </p>
                  </div>

                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleRecipe(recipe.id)}
                    aria-label={`Select ${recipe.name}`}
                    className="
                    size-5 shrink-0 cursor-pointer
                    rounded border-[#183C2B]/30
                    accent-[#C94E27]
                    focus:ring-2 focus:ring-[#C94E27]/30
                  "
                  />
                </label>
              );
            })}
          </div>
        </section>

        <aside
          className="
            h-fit rounded-2xl
            border border-[#183C2B]/10
            bg-[#F0EBE2]
            p-5 sm:p-6
            lg:sticky lg:top-6
          "
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2
                className="
                  text-2xl font-semibold
                  text-[#183C2B]
                "
              >
                Shopping preview
              </h2>

              <p className="mt-1 text-sm text-[#183C2B]/60">
                {combinedIngredients.length}{" "}
                {combinedIngredients.length === 1 ? "item" : "items"} total
              </p>
            </div>

            <span
              className="
                shrink-0 rounded-full
                bg-[#183C2B] px-3 py-1
                text-xs font-semibold
                text-white
              "
            >
              {selectedRecipeIds.length} recipes
            </span>
          </div>


          {selectedRecipes.length > 0 ? (
            <>
             <div className="my-6 space-y-3">
              {sortedCategories.map(([category, ingredients]) => {
                const isExpanded = expandedCategories.includes(category);

                return (
                  <div
                    key={category}
                    className="border-b border-[#183C2B]/10 pb-3 last:border-0"
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategory(category)}
                      aria-expanded={isExpanded}
                      className="
                        flex w-full items-center justify-between
                        gap-3 py-2 text-left
                        text-[#183C2B]
                        transition-colors hover:text-[#C94E27]
                      "
                    >
                      <span className="text-sm font-semibold">
                        {category}
                      </span>

                      <div className="flex items-center gap-3">
                        <span
                          className="
                            rounded-full bg-[#DCE5D8]
                            px-2.5 py-1 text-xs font-medium
                            text-[#183C2B]/75
                          "
                        >
                          {ingredients.length}
                        </span>

                        <svg
                          className={`size-4 shrink-0 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 20 20"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M5 7.5L10 12.5L15 7.5"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </button>

                    {isExpanded && (
                      <ul className="space-y-2 pb-2 pt-2">
                        {ingredients.map((ingredient) => (
                          <li
                            key={ingredient.id}
                            className="
                              flex items-start justify-between
                              gap-3 text-sm text-[#183C2B]/80
                            "
                          >
                            <span>{ingredient.name}</span>

                            <span className="shrink-0 font-medium text-[#183C2B]">
                              {formatQuantity(ingredient.quantity)}
                              {ingredient.unit ? ` ${ingredient.unit}` : ""}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

              <button
                type="button"
                onClick={onGenerate}
                disabled={selectedRecipeIds.length === 0}
                className="
                mt-3 w-full rounded-xl
                bg-[#C94E27] px-5 py-3.5
                font-semibold text-white
                transition-colors
                hover:bg-[#A83E20]
                disabled:cursor-not-allowed
                disabled:opacity-40
              "
              >
                Generate Shopping List
              </button>
            </>
          ) : (
            <div
              className="
                mt-8 rounded-xl
                border border-dashed
                border-[#183C2B]/20
                px-5 py-10 text-center
              "
            >
              <h3
                className="
                  text-xl font-semibold
                  text-[#183C2B]
                "
              >
                Nothing on the menu yet
              </h3>

              <p
                className="
                  mt-2 text-sm leading-relaxed
                  text-[#183C2B]/60
                "
              >
                Select a few recipes to see your combined ingredients here.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
