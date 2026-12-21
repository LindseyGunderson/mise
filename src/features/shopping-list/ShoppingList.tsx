
import type { Recipe } from "../../types/recipe";
import {
  isSameIngredient,
  combineIngredients,
  formatQuantity,
  groupIngredientsByCategory,
} from "./shoppingListUtils";
import { useState } from "react";

export interface ShoppingListProps {
  recipes: Recipe[];
  onBack: () => void;
}

export function ShoppingList({
  recipes,
  onBack,
}: ShoppingListProps) {
  const combinedIngredients = combineIngredients(
    recipes.flatMap((recipe) => recipe.ingredients),
  );

  const groupedIngredients = groupIngredientsByCategory(combinedIngredients);

  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);

  const totalItems = combinedIngredients.length;
  const checkedCount = checkedIngredients.length;

  const categoryOrder = [
    "Produce",
    "Meat & Protein",
    "Dairy",
    "Pantry",
  ];

  const sortedCategories = Object.entries(groupedIngredients)
    .filter(([, items]) => items.length > 0)
    .sort(([a], [b]) => {
      const aIndex = categoryOrder.indexOf(a);
      const bIndex = categoryOrder.indexOf(b);

      return (
        (aIndex === -1 ? 999 : aIndex) -
        (bIndex === -1 ? 999 : bIndex)
      );
    });

  const toggleIngredients = (ingredientKey: string) => {
    setCheckedIngredients((previous) =>
      previous.includes(ingredientKey)
        ? previous.filter((key) => key !== ingredientKey)
        : [...previous, ingredientKey],
    );
  };

  const resetCheckedIngredients = () => {
    setCheckedIngredients([]);
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 md:px-6">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#183C2B] md:text-4xl">
            Your shopping list
          </h1>

          <p className="mt-2 text-sm text-[#183C2B]/60">
            Everything you need for your selected recipes.
          </p>

          <p className="mt-2 text-sm font-medium text-[#183C2B]/70">
            {totalItems} {totalItems === 1 ? "item" : "items"} total
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="
            h-fit shrink-0 rounded-xl
            border border-[#183C2B]/20
            px-4 py-2.5 text-sm font-medium
            text-[#183C2B]
            transition-colors hover:bg-[#DCE5D8]/50
          "
        >
          Back
        </button>
      </div>

      {/* Shopping list actions */}
      <div className="mb-6 flex justify-end">
        <button
          type="button"
          onClick={resetCheckedIngredients}
          disabled={checkedCount === 0}
          className="
            text-sm font-medium text-[#183C2B]/60
            transition-colors hover:text-[#C94E27]
            disabled:cursor-not-allowed disabled:opacity-40
          "
        >
          Clear checked items
        </button>
      </div>

      {/* Ingredients */}
      <div className="space-y-8">
        {sortedCategories.map(([category, items]) => {
          const checkedInCategory = items.filter((ingredient) => {
            const key = `${ingredient.name}-${ingredient.unit}`;
            return checkedIngredients.includes(key);
          }).length;

          return (
            <section key={category}>
              <div className="mb-3 flex items-center justify-between border-b border-[#183C2B]/15 pb-2">
                <h2 className="text-lg font-semibold text-[#183C2B]">
                  {category}
                </h2>

                <span className="text-xs font-medium text-[#183C2B]/50">
                  {checkedInCategory}/{items.length} {items.length > 1 ? "items" : "item"}
                </span>
              </div>

              <ul className="divide-y divide-[#183C2B]/10">
                {items.map((ingredient) => {
                  const ingredientKey = `${ingredient.name}-${ingredient.unit}`;
                  const isChecked = checkedIngredients.includes(ingredientKey);

                  const ingredientRecipes = recipes.filter((recipe) =>
                    recipe.ingredients.some((recipeIngredient) =>
                      isSameIngredient(recipeIngredient, ingredient),
                    ),
                  );

                  return (
                    <li
                      key={ingredientKey}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <label className="flex min-w-0 cursor-pointer items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleIngredients(ingredientKey)}
                          className="
                            size-5 shrink-0 cursor-pointer
                            rounded border-[#183C2B]/30
                            accent-[#C94E27]
                            focus:ring-2 focus:ring-[#C94E27]/30
                          "
                        />

                        <div className="flex min-w-0 flex-col">
                          <span
                            className={`text-sm font-medium transition-colors ${
                              isChecked
                                ? "text-[#183C2B]/40 line-through"
                                : "text-[#183C2B]"
                            }`}
                          >
                            {ingredient.name}
                          </span>

                          <span className="mt-1 text-xs text-[#183C2B]/50">
                            {ingredientRecipes
                              .map((recipe) => recipe.name)
                              .join(" · ")}
                          </span>
                        </div>
                      </label>

                      <span
                        className={`shrink-0 text-sm font-medium ${
                          isChecked
                            ? "text-[#183C2B]/30 line-through"
                            : "text-[#183C2B]/70"
                        }`}
                      >
                        {formatQuantity(ingredient.quantity)}
                        {ingredient.unit ? ` ${ingredient.unit}` : ""}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}