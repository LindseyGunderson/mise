import type { Recipe } from "../types/recipe";
import { useState, useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export interface RecipeCardProps {
  recipe: Recipe;
  favorited: boolean;
  toggleFavorite: (recipeId: string) => void;
  onSelectRecipe: (recipeId: string) => void;
}

export function RecipeCard({
  recipe,
  favorited,
  toggleFavorite,
  onSelectRecipe,
}: RecipeCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [recipe.image]);

  const hasImage = Boolean(recipe.image) && !imageFailed;

  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <article
      onClick={() => onSelectRecipe(recipe.id)}
      className="
        group relative isolate aspect-4/5
        overflow-hidden rounded-2xl
        cursor-pointer bg-[#DCE5D8]
        border border-[#183C2B]/10
        transition-transform duration-200
        hover:-translate-y-1
      "
    >
      {hasImage ? (
        <img
          src={recipe.image}
          alt={recipe.name}
          onError={() => setImageFailed(true)}
          className="
              absolute inset-0 h-full w-full object-cover transition-transform duration-500 rounded-2xl border-3 border-white group-hover:scale-105  
            "
        />
      ) : (
        <div
          className="
          absolute inset-0 flex flex-col
          items-center justify-center gap-3
          bg-[#DCE5D8] text-[#355541]
          border-3 border-white rounded-2xl
        "
        >
          <span className="font-serif text-xl font-semibold">mise</span>
        </div>
      )}
      <div
        className="
          absolute inset-x-0 bottom-0
          h-full
          bg-linear-to-t
          from-[#102719]/95
          via-[#183C2B]/20
          to-transparent
          pointer-events-none
        "
        aria-hidden="true"
      />
      <button
        type="button"
        aria-label={`${
          favorited ? "Remove" : "Add"
        } ${recipe.name} ${favorited ? "from" : "to"} favourites`}
        aria-pressed={favorited}
        onClick={(event) => {
          event.stopPropagation();
          toggleFavorite(recipe.id);
        }}
        className="
          absolute right-3 top-3 z-10
          flex h-10 w-10 items-center justify-center
          rounded-full bg-[#F8F5EF]
          text-[#183C2B]
          shadow-sm transition-colors
          hover:bg-[#C94E27] hover:text-white
        "
      >
        {favorited ? (
          <FaHeart aria-hidden="true" className="h-5 w-5" />
        ) : (
          <FaRegHeart aria-hidden="true" className="h-5 w-5" />
        )}
      </button>

      <div className="absolute inset-x-0 bottom-0 z-1 flex flex-col gap-3 p-4 md:p-5 text-white">
        <h2
          className="
            line-clamp-2
            min-h-14
            text-xl font-semibold
            leading-7 tracking-tight
            text-balance
            md:text-2xl md:leading-8
          "
        >
          {recipe.name}
        </h2>
        <div
          className="
          flex flex-wrap items-center gap-x-4 gap-y-2
          text-sm font-medium
           text-white/95
        "
        >
          <span className="flex items-center gap-2">
            {recipe.prepTime} mins 
          </span>

          <span className="flex items-center gap-2">
              {recipe.cookTime} mins 
          </span>

          <span className="flex items-center gap-2">
            {recipe.servings} servings
          </span>
        </div>
      </div>
    </article>
  );
}