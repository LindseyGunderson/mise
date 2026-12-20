import type { Recipe } from "../types/recipe";
import { useState, useEffect } from "react";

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
              absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105  
            "
        />
      ) : (
        <div
          className="
          absolute inset-0 flex flex-col
          items-center justify-center gap-3
          bg-[#DCE5D8] text-[#355541]
        "
        >
          <span className="font-serif text-xl font-semibold">mise</span>
        </div>
      )}
      <div
        className="
          absolute inset-x-0 bottom-0
          h-[50%]
          bg-linear-to-t
          from-[#102719]/95
          via-[#183C2B]/85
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
        <svg
          viewBox="0 0 24 24"
          fill={favorited ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
        </svg>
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
          text-sm font-medium text-white/95
        "
        >
          <span className="flex items-center gap-2">
            {totalTime} mins
          </span>
        </div>
      </div>
    </article>
  );
}