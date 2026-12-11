import { useState, type ChangeEvent } from "react";
import recipesData from "./data/recipes.json";
import type { Recipe, RecipeCategory } from "./types/recipe";
import { RecipeCard } from "./components/RecipeCard";
import { matchesRecipe, matchCategory } from "./features/recipes/recipeUtils";
import { recipeCategories } from "./features/recipes/recipeCategories";
import { RecipeDetails } from "./features/recipes/RecipeDetails";
import { ShoppingListPage } from "./features/shopping-list/ShoppingListPage";

function App() {
  const recipes: Recipe[] = recipesData;

  const [currentView, setCurrentView] = useState<"recipes" | "shopping-list">(
    "recipes",
  );

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<
    RecipeCategory | "all"
  >("all");

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);

  const selectedRecipe = recipes.find(
    (recipe) => recipe.id === selectedRecipeId,
  );

  const searchItems = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const filteredRecipes = recipes.filter(
    (recipe) =>
      matchesRecipe(recipe, searchTerm) &&
      matchCategory(recipe, selectedCategory) &&
      (!showFavoritesOnly || favoriteIds.includes(recipe.id)),
  );

  const toggleFavorite = (recipeId: string) => {
    setFavoriteIds((previousIds) => {
      if (previousIds.includes(recipeId)) {
        return previousIds.filter((id) => id !== recipeId);
      }

      return [...previousIds, recipeId];
    });
  };

  return (
    <>
      <nav className="max-w-6xl flex items-center justify-between gap-8 border-b border-gray-200 px-6 py-2">
        <span className="mr-4 text-2xl font-bold tracking-tight text-gray-900">
          mise.
        </span>

        <div className="flex gap-4">
          <button
            onClick={() => setCurrentView("recipes")}
            className={`border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
              currentView === "recipes"
                ? "border-gray-900 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-900"
            }`}
          >
            Recipes
          </button>

          <button
            onClick={() => setCurrentView("shopping-list")}
            className={`border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
              currentView === "shopping-list"
                ? "border-gray-900 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-900"
            }`}
          >
            Shopping List
          </button>
        </div>
      </nav>
      <main className="min-h-screen bg-stone-50 max-w-6xl mx-auto p-4">
        <h1>Welcome to Mise</h1>
        <p>Your next favourite meal starts here.</p>

        {currentView === "shopping-list" ? (
          <ShoppingListPage
            recipes={recipes}
            favoriteIds={favoriteIds}
          />
        ) : selectedRecipe ? (
          <div>
            <RecipeDetails
              recipe={selectedRecipe}
              favorited={favoriteIds.includes(selectedRecipe.id)}
              toggleFavorite={toggleFavorite}
              goBack={() => setSelectedRecipeId(null)}
            />
          </div>
        ) : (
          <>
            <div className="mt-4 flex flex-col gap-3 items-center justify-center flex-1 sm:flex-row sm:gap-2 ">
              <input
                className="bg-white w-full p-2 rounded-lg shadow"
                type="text"
                placeholder="Search recipes..."
                value={searchTerm}
                onChange={searchItems}
              />

              <select
                className="bg-white p-2 rounded-lg shadow w-full sm:flex-1/4"
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(
                    event.target.value as RecipeCategory | "all",
                  )
                }
              >
                {recipeCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-8">
              <div className="flex flex-col-reverse gap-6 items-start justify-between sm:flex-row sm:items-center">
                <h2 className="text-3xl">Your Recipes</h2>
                <label>
                  <input
                    type="checkbox"
                    checked={showFavoritesOnly}
                    onChange={(event) =>
                      setShowFavoritesOnly(event.target.checked)
                    }
                  />
                  Show favorites only
                </label>
              </div>

              {filteredRecipes.length > 0 ? (
                <section className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {filteredRecipes.map((recipe) => (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      favorited={favoriteIds.includes(recipe.id)}
                      toggleFavorite={toggleFavorite}
                      onSelectRecipe={setSelectedRecipeId}
                    />
                  ))}
                </section>
              ) : (
                <section className="mt-8 bg-white border border-[#e5e5ea] text-center rounded-2xl p-8 md:gap-1 md:p-12">
                  <p>No recipes found.</p>
                </section>
              )}
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default App;
