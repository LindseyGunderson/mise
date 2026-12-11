import { useState } from "react";
import type { Recipe } from "../../types/recipe";
import { RecipeSelector } from "./RecipeSelector";
import { ShoppingList } from "./ShoppingList";

interface ShoppingListPageProps {
  recipes: Recipe[];
  favoriteIds: string[];
}
export function ShoppingListPage({
  recipes,
  favoriteIds,
}: ShoppingListPageProps) {
const [selectedRecipeIds, setSelectedRecipeIds] = useState<string[]>([]);
const [showGeneratedList, setShowGeneratedList] = useState(false);

const selectedRecipes = recipes.filter((recipe) => selectedRecipeIds.includes(recipe.id));

const shoppingListIngredients = selectedRecipes.flatMap((recipe) => recipe.ingredients);

const toggleRecipe = (recipeId: string) => {
    setSelectedRecipeIds((prevSelected) => {
        if(prevSelected.includes(recipeId)) {
            return prevSelected.filter((id) => id !== recipeId);
        }
        return [...prevSelected, recipeId];
    })
}
    return (
        <div>
            {showGeneratedList ? (
                <ShoppingList 
                    ingredients={shoppingListIngredients}
                    onBack={() => setShowGeneratedList(false)} />
            ) : (
                <RecipeSelector 
                    recipes={recipes}
                    favoriteIds={favoriteIds}
                    selectedRecipeIds={selectedRecipeIds}
                    onToggleRecipe={toggleRecipe}
                    onGenerate={() => setShowGeneratedList(true)}
                />
            )}
        </div>
    )

}
