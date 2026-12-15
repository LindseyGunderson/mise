import type { Recipe } from "../../types/recipe";
import { isSameIngredient, combineIngredients, formatQuantity, groupIngredientsByCategory } from "./shoppingListUtils";
import { useState } from "react";

export interface ShoppingListProps {
  recipes: Recipe[];
  onBack: () => void;
}

export function ShoppingList({
    recipes,
    onBack,
}: ShoppingListProps) {

    const combinedIngredients = combineIngredients(recipes.flatMap((recipe) => recipe.ingredients));

    const groupedIngredients = groupIngredientsByCategory(combinedIngredients);

    const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);

    const totalItems = combinedIngredients.length;

    const toggleIngredients = (ingredientKey: string) => {
        setCheckedIngredients((previous) => {
            if(previous.includes(ingredientKey)) {
                return previous.filter((key) => key !== ingredientKey)
            }

            return [...previous, ingredientKey]
        })
    }

    const resetCheckedIngredients = () => {
        setCheckedIngredients([]);
    }

  return (
    <div className="max-w-3xl mx-auto">
        <div className="text-right mb-4">
            <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
            >
            Back to Recipe Selection
            </button>
            
        </div>
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Your Shopping List
                <span> ({totalItems} items)</span>
            </h1>
            <p className="mt-1 mb-6 text-sm text-gray-500">
                Ingredient list for your selected recipes.
            </p>
            </div>

            <div>
                <button
                    type="button"
                    onClick={resetCheckedIngredients}
                    disabled={checkedIngredients.length === 0}
                    className="text-sm text-gray-500 hover:text-gray-900 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                    Clear checked items
                </button>
            </div>
        </div>
         
       
        <div className="space-y-8">
            {Object.entries(groupedIngredients).filter(([category, items]) => items.length > 0).map(([category, items]) => (
                <section key={category}>
                    <h2 className="text-lg font-semibold uppercase">{category}</h2>

                    <ul className="divide-y divide-gray-200">
                        {items.map((ingredient) => {
                            
                            const ingredientKey = `${ingredient.name}-${ingredient.unit}`
                            const isChecked = checkedIngredients.includes(ingredientKey)
                            
                            const ingredientRecipes = recipes.filter((recipe) =>
                                recipe.ingredients.some((recipeIngredient) =>
                                    isSameIngredient(recipeIngredient, ingredient)
                                )
                            )

                            return (
                              <li
                                key={ingredientKey}
                                className="flex items-center justify-between py-3"
                              >
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() =>
                                        toggleIngredients(ingredientKey)
                                        }
                                        className="sr-only"
                                    />
                                    <span 
                                    className={`flex size-5 items-center justify-center rounded-md border transition-all duration-200
                                    ${isChecked ? "bg-gray-900 border-gray-900" : "bg-white border-gray-300"}
                                    `}>
                                        {isChecked && (
                                            <svg
                                                viewBox="0 0 16 16"
                                                className="size-3.5 text-white animate-in"
                                                fill="none"
                                            >
                                                <path
                                                    d="M3 8L6.5 11.5L13 4.5"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        )}
                                    </span>
                                    <div className="flex flex-col">
                                        <span 
                                        className={`text-sm font-medium transition-colors duration-200 ${isChecked ? "text-gray-400 line-through" : " text-gray-800"}`}>
                                        {ingredient.name}
                                        </span>
                                        <span className="text-xs text-gray-500 mt-1">{ingredientRecipes.map((recipe) => recipe.name).join(" · ")}</span>
                                    </div>
                                </label>

                                <span className={`text-sm ${isChecked ? "text-gray-300" : "text-gray-500"}`}>
                                  {formatQuantity(ingredient.quantity)}{" "}
                                  {ingredient.unit}
                                </span>
                              </li>
                            );
                        }
                    )}
                    </ul>
                </section>
            ))
        }
        </div>

    </div>

  )
}