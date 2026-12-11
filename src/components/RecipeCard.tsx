import type { Recipe } from '../types/recipe';

export interface RecipeCardProps {
  recipe: Recipe;
  favorited: boolean;
  toggleFavorite: (recipeId: string) => void;
  onSelectRecipe: (recipeId: string) => void;
}

export function RecipeCard({ recipe, favorited, toggleFavorite, onSelectRecipe }: RecipeCardProps) {
  return (
    <article
      className="bg-white border border-[#e5e5ea] flex flex-col gap-0.5 rounded-2xl px-3 py-4 md:gap-1 md:px-6 md:py-6"
       onClick={() => onSelectRecipe(recipe.id)}>
      <img src={recipe.image} alt={recipe.name} className="w-full h-48 object-cover rounded-lg border border-[#e5e5ea]" />
      <button
        aria-label={`${favorited ? "Remove" : "Add"} ${recipe.name} ${
          favorited ? "from" : "to"
        } favorites`}
        aria-pressed={favorited}
        onClick={(event) => {
          event.stopPropagation();
          toggleFavorite(recipe.id);
        }}
      >
        {favorited ? "Favorited" : "Add to Favorites"}
      </button>
      <h2 className="text-lg font-semibold mt-2">{recipe.name}</h2>
      <p className="mt-4">{recipe.description}</p>
      <p className="mt-2">Cook Time: {recipe.prepTime + recipe.cookTime} minutes</p>
    </article>
  );
}