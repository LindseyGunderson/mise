import { useState, type ChangeEvent } from "react";
import recipesData from "./data/recipes.json";
import type { Recipe, RecipeCategory } from "./types/recipe";
import { RecipeCard } from "./components/RecipeCard";
import { matchesRecipe, matchCategory } from "./features/recipes/recipeUtils";
import { recipeCategories } from "./features/recipes/recipeCategories";

function App() {
  const recipes: Recipe[] = recipesData;

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<
    RecipeCategory | "all"
  >("all");

  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);


  const searchItems = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const filteredRecipes = recipes.filter(
    (recipe) =>
      matchesRecipe(recipe, searchTerm) &&
      matchCategory(recipe, selectedCategory),
  );

  const toggleFavorite = (recipeId: string) => {
    setFavoriteIds((previousIds) => {
      if(previousIds.includes(recipeId)) {
        return previousIds.filter((id) => id !== recipeId);
      }

       return [...previousIds, recipeId];
    });
  }

  return (
    <main className="min-h-screen bg-stone-50 max-w-6xl mx-auto p-4">
      <h1>Welcome to Mise</h1>
      <p>Your next favourite meal starts here.</p>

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
            setSelectedCategory(event.target.value as RecipeCategory | "all")
          }
        >
          {recipeCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {filteredRecipes.length > 0 ? (
        <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard 
              key={recipe.id} 
              recipe={recipe} 
              favorited={favoriteIds.includes(recipe.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </section>
      ) : (
        <section className="mt-8 bg-white border border-[#e5e5ea] text-center rounded-2xl p-8 md:gap-1 md:p-12">
          <p>No recipes found.</p>
        </section>
      )}
    </main>
  );
}

export default App;