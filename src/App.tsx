
import { useState, useEffect } from "react";
import recipesData from "./data/recipes.json";
import type { Recipe, RecipeCategory } from "./types/recipe";

import { RecipeCard } from "./components/RecipeCard";
import { RecipeDetails } from "./features/recipes/RecipeDetails";
import { RecipeForm } from "./features/recipes/RecipeForm";
import { matchesRecipe, matchCategory, isRecipe } from "./features/recipes/recipeUtils";
import { recipeCategories } from "./features/recipes/recipeCategories";

import { ShoppingListPage } from "./features/shopping-list/ShoppingListPage";
import { MealPlanner } from "./features/meal-planner/MealPlanner"

import headerImage from "../public/images/recipe-hero.jpg";

type AppView =
  | "recipes"
  | "meal-planner"
  | "shopping-list"
  | "recipe-form";

const initialRecipes: Recipe[] = recipesData;

function App() {

  const [currentView, setCurrentView] = useState<AppView>("recipes");

  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    try {
      const savedRecipes = localStorage.getItem("mise-recipes");

      if (savedRecipes) {
        const parsedRecipes: unknown = JSON.parse(savedRecipes);

        if (
          Array.isArray(parsedRecipes) &&
          parsedRecipes.every(isRecipe)
        ) {
          return parsedRecipes;
        }
      }

      return initialRecipes;
    } catch {
      return initialRecipes;
    }
  });

  useEffect(() => {
    localStorage.setItem("mise-recipes", JSON.stringify(recipes));
  }, [recipes]);
  

  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [editingRecipeId, setEditingRecipeId] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<RecipeCategory | "all">("all");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    const favoriteRecipes = localStorage.getItem("mise-favorites");

    if(favoriteRecipes) {
      try {
        return JSON.parse(favoriteRecipes);
      } catch {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("mise-favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);


  const selectedRecipe = recipes.find(
    (recipe) => recipe.id === selectedRecipeId
  );

  const editingRecipe = recipes.find(
    (recipe) => recipe.id === editingRecipeId
  );

  const filteredRecipes = recipes.filter(
    (recipe) =>
      matchesRecipe(recipe, searchTerm) &&
      matchCategory(recipe, selectedCategory) &&
      (!showFavoritesOnly || favoriteIds.includes(recipe.id))
  );

  const navigateToRecipes = () => {
    setCurrentView("recipes");
    setSelectedRecipeId(null);
  };

  const navigateToMealPlanner = () => {
    setCurrentView("meal-planner");
    setSelectedRecipeId(null);
  };

  const navigateToShoppingList = () => {
    setCurrentView("shopping-list");
    setSelectedRecipeId(null);
  };

  const handleAddRecipe = () => {
    setEditingRecipeId(null);
    setSelectedRecipeId(null);
    setCurrentView("recipe-form");
  };

  const handleEditRecipe = (recipeId: string) => {
    setEditingRecipeId(recipeId);
    setCurrentView("recipe-form");
  };

  const handleSaveRecipe = (recipe: Recipe) => {
    setRecipes((previousRecipes) => {
      if (editingRecipeId) {
        return previousRecipes.map((existingRecipe) =>
          existingRecipe.id === editingRecipeId
            ? recipe
            : existingRecipe
        );
      }

      return [...previousRecipes, recipe];
    });

    setEditingRecipeId(null);
    setSelectedRecipeId(null);
    setCurrentView("recipes");
  };

  const handleCancelRecipeForm = () => {
    setEditingRecipeId(null);
    setCurrentView("recipes");
  };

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
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-8 bg-[#183C2B] px-6 py-4">
        <span className="mr-4 text-2xl font-bold text-white">
          mise<span className="text-3xl text-[#C94E27]">.</span>
        </span>

        <div className="flex gap-4">
          <button
            onClick={navigateToRecipes}
            className={`rounded-2xl px-4 py-2 text-sm font-medium transition-colors ${
              currentView === "recipes"
                ? "bg-white text-[#183C2B]"
                : "text-white hover:text-white/75"
            }`}
          >
            Recipes
          </button>

          <button
            onClick={navigateToMealPlanner}
            className={`rounded-2xl px-4 py-2 text-sm font-medium transition-colors ${
              currentView === "meal-planner"
                ? "bg-white text-[#183C2B]"
                : "text-white hover:text-white/75"
            }`}
          >
            Meal Planner
          </button>

          <button
            onClick={navigateToShoppingList}
            className={`rounded-2xl px-4 py-2 text-sm font-medium transition-colors ${
              currentView === "shopping-list"
                ? "bg-white text-[#183C2B]"
                : "text-white hover:text-white/75"
            }`}
          >
            Shopping List
          </button>
        </div>
      </nav>

      <main className="mx-auto min-h-screen max-w-6xl bg-[#F6F2EA]">

        <div hidden={currentView !== "shopping-list"}>
          <ShoppingListPage
            recipes={recipes}
            favoriteIds={favoriteIds}
          />
        </div>

        {currentView === "meal-planner" && (
          <section className="px-6 py-16">
            <h1 className="font-serif text-4xl font-bold text-[#183C2B]">
              <MealPlanner />
            </h1>
            
          </section>
        )}
        
        {currentView === "recipe-form" && (
          <RecipeForm
            recipe={editingRecipe}
            onSubmit={handleSaveRecipe}
            onCancel={handleCancelRecipeForm}
          />
        )}

        {currentView === "recipes" && selectedRecipe && (
          <RecipeDetails
            recipe={selectedRecipe}
            favorited={favoriteIds.includes(selectedRecipe.id)}
            toggleFavorite={toggleFavorite}
            goBack={() => setSelectedRecipeId(null)}
            onEdit={() => handleEditRecipe(selectedRecipe.id)}
          />
        )}

        {currentView === "recipes" && !selectedRecipe && (
          <>
            <header className="relative isolate flex min-h-85 items-center overflow-hidden bg-[#F8F5EF] md:min-h-95">
              <img
                src={headerImage}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 z-0 h-full w-full object-cover object-center"
              />

              <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-[#F8F5EF]/80 via-[#F8F5EF]/35 to-transparent" />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-linear-to-b from-transparent via-[#F8F5EF]/70 to-[#F8F5EF] md:h-40" />

              <div className="relative z-20 flex w-full flex-col">
                <div className="px-6 py-10 md:px-12 md:py-14">
                  <h1 className="font-serif text-5xl font-bold tracking-tight text-[#183C2B] sm:text-6xl md:text-7xl">
                    Recipes
                  </h1>

                  <p className="mt-2 max-w-md text-base text-[#183C2B] sm:text-lg md:text-xl">
                    Simple, delicious meals for every day.
                  </p>
                </div>

                <div className="flex flex-col gap-3 px-4 sm:flex-row">
                  <div className="relative flex-1">
                    <label htmlFor="recipe-search" className="sr-only">
                      Search recipes
                    </label>

                    <input
                      id="recipe-search"
                      className="h-12 w-full rounded-full border border-[#183C2B]/35 bg-[#F8F5EF] pl-12 pr-4 text-[#183C2B] outline-none transition-colors placeholder:text-[#183C2B] focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
                      type="text"
                      placeholder="Search recipes..."
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                    />
                  </div>

                  <div className="relative sm:w-60">
                    <label htmlFor="recipe-category" className="sr-only">
                      Filter recipes by category
                    </label>

                    <select
                      id="recipe-category"
                      className="h-12 w-full appearance-none rounded-full border border-[#183C2B]/35 bg-[#F0EBE2] px-5 pr-12 text-[#183C2B] outline-none transition-all duration-200 hover:border-[#183C2B]/40 focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
                      value={selectedCategory}
                      onChange={(event) =>
                        setSelectedCategory(
                          event.target.value as RecipeCategory | "all"
                        )
                      }
                    >
                      {recipeCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#183C2B]"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </div>
              </div>
            </header>

            <div className="p-4 px-6">
              <div className="mt-10 flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">

                <button
                  type="button"
                  onClick={handleAddRecipe}
                  className="rounded-full bg-[#183C2B] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#24543D]"
                >
                  + Add New Recipe
                </button>

                <label
                  htmlFor="favorites-filter"
                  className="inline-flex w-full cursor-pointer items-center justify-end gap-3 text-sm font-medium text-[#183C2B] sm:w-auto"
                >
                  <input
                    id="favorites-filter"
                    type="checkbox"
                    checked={showFavoritesOnly}
                    onChange={(event) =>
                      setShowFavoritesOnly(event.target.checked)
                    }
                    className="h-5 w-5 cursor-pointer rounded border-[#183C2B]/30 accent-[#C94E27] focus:ring-2 focus:ring-[#C94E27]"
                  />
                  Show favorites only
                </label>
              </div>

              {filteredRecipes.length > 0 ? (
                <section className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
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
                <section className="mt-6 flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#183C2B]/10 bg-[#DCE5D8] px-6 py-16 text-center">
                  <h3 className="text-xl font-semibold text-[#183C2B]">
                    No recipes found
                  </h3>

                  <p className="max-w-sm text-sm text-[#183C2B]/65">
                    Try another search or category to find something delicious.
                  </p>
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
