import type { Recipe } from "../../types/recipe";
import { FaArrowLeft, FaHeart, FaRegHeart } from "react-icons/fa";
import { formatQuantity } from "../shopping-list/shoppingListUtils";

export interface RecipeDetailsProps {
  recipe: Recipe;
  favorited: boolean;
  toggleFavorite: (recipeId: string) => void;
  onEdit: () => void;
  goBack: () => void;
}

export function RecipeDetails({
  recipe,
  favorited,
  toggleFavorite,
  onEdit,
  goBack,
}: RecipeDetailsProps) {
  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
      <header className="relative mb-8 rounded-2xl bg-[#F8F5EF] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <button
          onClick={goBack}
          className="cursor-pointer mb-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-[#C94E27] transition-colors hover:text-[#A83E20] sm:text-base"
        >
          <FaArrowLeft aria-hidden="true" />
          Back to recipes
        </button>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative order-1 mx-auto w-full max-w-[560px] lg:order-2 lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-full w-full rotate-[-3deg] rounded-[2rem] border border-[#183C2B]/10 bg-[#DCE5D8] sm:-left-5 sm:-top-5"
            />

            {recipe.image ? (
              <img
                src={recipe.image}
                alt={recipe.name}
                className="relative z-10 aspect-square w-full rounded-[1.75rem] border-4 border-white object-cover shadow-md"
              />
            ) : (
              <div className="relative z-10 aspect-square w-full rounded-[1.75rem] border-4 border-white bg-[#DCE5D8]" />
            )}

            <button
              aria-label={`${favorited ? "Remove" : "Add"} ${recipe.name} ${favorited ? "from" : "to"} favorites`}
              aria-pressed={favorited}
              onClick={() => toggleFavorite(recipe.id)}
              className="cursor-pointer absolute right-4 top-4 z-20 flex items-center gap-2 rounded-full bg-[#F8F5EF] px-4 py-3 text-sm font-medium text-[#183C2B] shadow-md transition-colors hover:bg-[#DCE5D8]"
            >
              {favorited ? (
                <FaHeart
                  aria-hidden="true"
                  className="text-xl text-[#C94E27]"
                />
              ) : (
                <FaRegHeart
                  aria-hidden="true"
                  className="text-xl text-[#C94E27]"
                />
              )}
              {favorited ? "Saved" : "Save recipe"}
            </button>
          </div>

          <div className="order-2 mx-auto w-full max-w-xl text-center lg:order-1 lg:mx-0 lg:text-left">
            <h1 className="mb-5 font-display text-5xl leading-[1.05] text-[#183C2B] sm:text-6xl lg:text-7xl">
              {recipe.name}
            </h1>

            <p className="mx-auto max-w-lg text-base leading-relaxed text-[#373A35] sm:text-lg lg:mx-0">
              {recipe.description}
            </p>
            <button
              type="button"
              onClick={onEdit}
              className="mt-6 rounded-full bg-[#183C2B] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#24543D]"
            >
              Edit Recipe
            </button>
          </div>
        </div>
      </header>

      <div className="my-8 grid grid-cols-2 border-y border-[#183C2B]/20 py-5 sm:grid-cols-4">
        {[
          { label: "Prep time", value: `${recipe.prepTime} min` },
          { label: "Cook time", value: `${recipe.cookTime} min` },
          { label: "Total time", value: `${totalTime} min` },
          { label: "Servings", value: recipe.servings },
        ].map((item) => (
          <div
            key={item.label}
            className="px-3 py-2 text-center first:pl-0 last:pr-0 sm:border-r sm:border-[#183C2B]/20 sm:last:border-r-0"
          >
            <p className="mb-1 text-xs uppercase tracking-wider text-[#77736B]">
              {item.label}
            </p>
            <p className="font-serif text-xl text-[#183C2B]">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="relative mt-14">
        <div
          aria-hidden="true"
          className="absolute -left-3 -top-3 h-full w-full rotate-[-2deg] rounded-[2rem] border border-[#183C2B]/10 bg-[#DCE5D8] sm:-left-5 sm:-top-5"
        />

        <div className="relative z-10 rounded-[1.75rem] border-4 border-white bg-white p-6 shadow-md sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-10">
            <section
              aria-labelledby="ingredients-heading"
              className="md:border-r md:border-[#183C2B]/15 md:pr-10"
            >
              <h2
                id="ingredients-heading"
                className="mb-6 font-display text-3xl text-[#183C2B] sm:text-4xl"
              >
                Ingredients
              </h2>

              <ul className="space-y-0 text-[#183C2B]">
                {recipe.ingredients.map((ingredient) => (
                  <li
                    key={ingredient.id}
                    className="flex items-center justify-between gap-4 border-b border-[#183C2B]/15 py-4 first:pt-0 last:border-0 last:pb-0"
                  >
                    <span className="text-sm leading-relaxed sm:text-base">
                      {ingredient.name}
                    </span>

                    <span className="shrink-0 text-sm font-medium">
                      {formatQuantity(ingredient.quantity)}
                      {ingredient.unit ? ` ${ingredient.unit}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="instructions-heading">
              <h2
                id="instructions-heading"
                className="mb-6 font-display text-3xl text-[#183C2B] sm:text-4xl"
              >
                Instructions
              </h2>

              <ol className="space-y-5">
                {recipe.instructions.map((instruction, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="shrink-0 font-display text-xl text-[#183C2B]">
                      {String(index + 1).padStart(2, "0")}<span className="text-[#C94E27]">.</span>
                    </span>

                    <p className="pt-0.5 text-sm leading-relaxed text-[#373A35] sm:text-base">
                      {instruction}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
