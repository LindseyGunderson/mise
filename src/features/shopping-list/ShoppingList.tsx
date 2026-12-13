import type { Ingredient } from "../../types/recipe";
import { combineIngredients, formatQuantity, groupIngredientsByCategory } from "./shoppingListUtils";

export interface ShoppingListProps {
  ingredients: Ingredient[];
  onBack: () => void;
}

export function ShoppingList({
    ingredients,
    onBack,
}: ShoppingListProps) {

    const combinedIngredients = combineIngredients(ingredients);

    const groupedIngredients = groupIngredientsByCategory(combinedIngredients);
  return (
    <div className="max-w-3xl mx-auto p-4">
        <div className="text-right mb-4">
            <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
            >
            Back to Recipe Selection
            </button>
        </div>
        
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Your Shopping List</h1>
        <p className="mt-1 mb-6 text-sm text-gray-500">
            Ingredient list for your selected recipes.
        </p>
        <div className="space-y-8">
            {Object.entries(groupedIngredients).filter(([category, items]) => items.length > 0).map(([category, items]) => (
                <section key={category}>
                    <h2 className="text-lg font-semibold uppercase">{category}</h2>

                    <ul className="divide-y divide-gray-200">
                        {items.map((ingredient) => (
                            <li key={`${ingredient.name}-${ingredient.unit}`}
                                className="flex items-center justify-between py-3">
                                    <span className="text-sm font-medium text-gray-800">{ingredient.name}</span>
                                    <span className="text-sm text-gray-500">
                                        {formatQuantity(ingredient.quantity)}{" "}
                                        {ingredient.unit} 
                                    </span>
                            </li>
                        ))}
                    </ul>
                </section>

            ))
        }
        </div>

    </div>

  )
}