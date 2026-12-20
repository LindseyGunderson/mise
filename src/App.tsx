import { useState, type ChangeEvent } from "react";
import recipesData from "./data/recipes.json";
import type { Recipe, RecipeCategory } from "./types/recipe";
import { RecipeCard } from "./components/RecipeCard";
import { matchesRecipe, matchCategory } from "./features/recipes/recipeUtils";
import { recipeCategories } from "./features/recipes/recipeCategories";
import { RecipeDetails } from "./features/recipes/RecipeDetails";
import { ShoppingListPage } from "./features/shopping-list/ShoppingListPage";
import headerImage from "../public/images/recipe-hero.jpg";

function App() {
  const recipes: Recipe[] = recipesData;

  const [currentView, setCurrentView] = useState<
    "recipes" | "shopping-list" | "favorites"
  >("recipes");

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
      <nav className="max-w-6xl flex items-center justify-between gap-8 bg-[#183C2B] px-6 py-4">
        <span className="mr-4 text-2xl font-bold text-white">
          mise<span className="text-3xl text-[#C94E27]">.</span>
        </span>

        <div className="flex gap-4">
          <button
            onClick={() => setCurrentView("recipes")}
            className={`px-4 py-2 rounded-2xl text-sm font-medium transition-colors ${
              currentView === "recipes"
                ? "bg-white text-[#183C2B]"
                : "border-transparent text-white hover:text-white"
            }`}
          >
            Recipes
          </button>

          <button
            onClick={() => setCurrentView("favorites")}
            className={`px-4 py-0 rounded-2xl text-sm font-medium transition-colors ${
              currentView === "favorites"
                ? "bg-white text-[#183C2B]"
                : "text-white "
            }`}
          >
            Favorites
          </button>
          <button
            onClick={() => setCurrentView("shopping-list")}
            className={`px-4 py-0 rounded-2xl text-sm font-medium transition-colors ${
              currentView === "shopping-list"
                ? "bg-white text-[#183C2B]"
                : "text-white "
            }`}
          >
            Shopping List
          </button>
        </div>
      </nav>
      <main className="min-h-screen bg-[#F6F2EA] max-w-6xl mx-auto">
        {currentView === "shopping-list" ? (
          <ShoppingListPage recipes={recipes} favoriteIds={favoriteIds} />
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
            <header
              className="
                relative isolate overflow-hidden
                min-h-85 md:min-h-95
                flex items-center
                bg-[#F8F5EF]
              "
            >
              <img
                src={headerImage}
                alt=""
                aria-hidden="true"
                className="
                  absolute inset-0 z-0
                  h-full w-full
                  object-cover object-center
                "
              />

              <div
                className="
                  absolute inset-0 z-10
                  bg-linear-to-r
                  from-[#F8F5EF]/80
                  via-[#F8F5EF]/35
                  to-transparent
                  pointer-events-none
                "
              />

              <div
                className="
                absolute inset-x-0 bottom-0 z-10
                h-32 md:h-40
                bg-linear-to-b
                from-transparent
                via-[#F8F5EF]/70
                to-[#F8F5EF]
                pointer-events-none
              "
              />

              <div
                className="
                  relative z-20
                  flex w-full flex-col
                "
              >
                <div
                  className="
                  px-6 py-10
                  md:px-12 md:py-14
                "
                >
                  <h1
                    className="
                      font-serif
                      text-5xl sm:text-6xl md:text-7xl
                      font-bold tracking-tight
                      text-[#183C2B]
                    "
                  >
                    Recipes
                  </h1>

                  <p
                    className="
                      mt-2 max-w-md
                      text-base sm:text-lg md:text-xl
                      text-[#183C2B]
                    "
                  >
                    Simple, delicious meals for every day.
                  </p>
                </div>

                <div className="px-4 flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <label htmlFor="recipe-search" className="sr-only">
                      Search recipes
                    </label>

                    <input
                      id="recipe-search"
                      className="
                        h-12 w-full rounded-full
                        border border-[#183C2B]/35
                        bg-[#F8F5EF]
                        pl-12 pr-4
                        text-[#183C2B]
                        placeholder:text-[#183C2B]
                        outline-none
                        transition-colors
                        focus:border-[#183C2B]
                        focus:ring-2
                        focus:ring-[#183C2B]/10
                      "
                      type="text"
                      placeholder="Search recipes..."
                      value={searchTerm}
                      onChange={searchItems}
                    />
                  </div>
                  <div className="relative sm:w-60">
                    <label htmlFor="recipe-category" className="sr-only">
                      Filter recipes by category
                    </label>
                    <select
                      className="
                        h-12 w-full appearance-none
                        rounded-full border border-[#183C2B]/35
                        bg-[#F0EBE2]
                        px-5 pr-12 text-[#183C2B] cursor-pointer
                        outline-none transtiion-all duration-200
                        hover:border-[#183C2B]/40
                        focus:border-[#183C2B]
                        focus:ring-2 focus:ring-[#183C2B]/10
                      "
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
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="
                      pointer-events-none
                      absolute right-5 top-1/2
                      h-5 w-5 -translate-y-1/2
                      text-[#183C2B]
                    "
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </div>
              </div>
            </header>

            <div className="p-4 px-6">
              <div className="mt-10">
                <div className="flex flex-col-reverse gap-6 items-start justify-between sm:flex-row sm:items-center">
                  <label className="w-full inline-flex cursor-pointer items- justify-end gap-3 text-sm font-medium text-[#183C2B]">
                    <input
                      type="checkbox"
                      checked={showFavoritesOnly}
                      onChange={(event) =>
                        setShowFavoritesOnly(event.target.checked)
                      }
                      className="h-5 2-5 cursor-pointer rounded border-[#183C2B]/30
                    accent-[#C94E27]
                    focus:ring-2 focus:ring-[#C94E27]"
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
                  <section
                    className="
                  mt-6 flex flex-col items-center
                  justify-center gap-3
                  rounded-2xl border border-[#183C2B]/10
                  bg-[#DCE5D8]
                  px-6 py-16 text-center
                "
                  >
                    <h3 className="text-xl font-semibold text-[#183C2B]">
                      No recipes found
                    </h3>
                    <p className="max-w-sm text-sm text-[#183C2B]/65">
                      Try another search or category to find something
                      delicious.
                    </p>
                  </section>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default App;
