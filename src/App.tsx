import recipesData from "./data/recipes.json";
import type { Recipe } from "./types/recipe";
import { RecipeCard } from "./components/RecipeCard";

function App() {

  const recipes: Recipe[] = recipesData;



  return (
    <main className="min-h-screen bg-stone-50 max-w-6xl mx-auto">
      <h1>Welcome to Mise</h1>
      <p>Your next favourite meal starts here.</p>
      
      <section className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </section>
    </main>
  );
}

export default App;