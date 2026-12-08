import { useState, type ChangeEvent }  from "react";
import recipesData from "./data/recipes.json";
import type { Recipe } from "./types/recipe";
import { RecipeCard } from "./components/RecipeCard";
import { matchesRecipe } from "./features/recipes/recipeUtils";

function App() {

  const recipes: Recipe[] = recipesData;

  const [searchTerm, setSearchTerm] = useState("");

  const searchItems = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const filteredRecipes = recipes.filter((recipe) => matchesRecipe(recipe, searchTerm));

  return (
    <main className="min-h-screen bg-stone-50 max-w-6xl mx-auto p-4">
      <h1>Welcome to Mise</h1>
      <p>Your next favourite meal starts here.</p>
      
       <input
          className="mt-4 bg-white w-full p-2 rounded-lg shadow"
          type="text"
          placeholder="Search recipes..."
          value={searchTerm}
          onChange={searchItems}
        />
      <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </section>
    </main>
  );
}

export default App;