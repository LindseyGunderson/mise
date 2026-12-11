import type { Ingredient } from "../../types/recipe";
import { combineIngredients } from "./shoppingListUtils";

export interface ShoppingListProps {
  ingredients: Ingredient[];
  onBack: () => void;
}


export function ShoppingList({
    ingredients,
    onBack,
}: ShoppingListProps) {

  return (
    <div className="max-w-6xl mx-auto p-4">
        <div className="text-right mb-4">
            <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
            >
            Back to Recipe Selection
            </button>
        </div>
        
        <div>
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 mb-6">Your Shopping List</h1>

            <ul className="divide-y divide-gray-100">
                {combineIngredients(ingredients).map((ingredient, index) => (
                    <li className="py-2" key={`${ingredient.id}-${index}`}>
                        <label className="flex items-center gap-8">
                            <span className=" text-gray-800">
                            {ingredient.name}
                            </span>

                            <span className="text-sm text-gray-500">
                            {ingredient.quantity} {ingredient.unit}
                            </span>
                        </label>
                    </li>
                ))}
            </ul>
        </div>
       
    </div>
  )
}