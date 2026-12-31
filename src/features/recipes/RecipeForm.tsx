import type { Recipe, RecipeCategory, Ingredient, IngredientCategory } from "../../types/recipe";
import { useState } from "react";
import {
  recipeFormCategories,
  ingredientCategories,
} from "./recipeCategories";
import { FiTrash2 } from "react-icons/fi";
import { FaArrowLeft } from "react-icons/fa";

interface RecipeFormProps {
    recipe?: Recipe;
    onSubmit: (recipe: Recipe) => void;
    onCancel: () => void;
}

export function RecipeForm({
    recipe,
    onSubmit,
    onCancel,
}: RecipeFormProps ) {

    const [name, setName] = useState(recipe?.name ?? "")
    const [description, setDescription] = useState(recipe?.description ?? "")

    const [prepTime, setPrepTime] = useState(recipe?.prepTime ?? 0)
    const [cookTime, setCookTime] = useState(recipe?.cookTime ?? 0)
    const [servings, setServings] = useState(recipe?.servings ?? 1)

    const [category, setCategory] = useState<RecipeCategory>(recipe?.category ?? "other")

    const [ingredients, setIngredients] = useState<Ingredient[]>(
        recipe?.ingredients ?? [
            createEmptyIngredient(),
            createEmptyIngredient(),
            createEmptyIngredient(),
        ]
    );

    const [instructions, setInstructions] = useState<string[]>(
        recipe?.instructions ?? [
            "",
            ""
        ]
    );

    const [errors, setErrors] = useState<{
        name?: string;
        ingredients?: string;
        instructions?: string;
    }>({});

    function createEmptyIngredient(): Ingredient {
        return {
            id: crypto.randomUUID(),
            name: "",
            quantity: 0,
            unit: "",
            category: "other",
        };
    }

    function addIngredient() {

        setIngredients((previousIngredients) => {
           return [
                ...previousIngredients,
                createEmptyIngredient(),
            ]
        });
    }

    function removeIngredient(ingredientId: string) {
      setIngredients((previousIngredients) => {
         return previousIngredients.filter((ingredient) => ingredient.id !== ingredientId)
        });
    }

    function addInstruction() {
        setInstructions((previousInstructions) => [
            ...previousInstructions,
            "",
        ]);
    }

    function removeInstruction(index: number){
        setInstructions((previousInstructions) => {
            return previousInstructions.filter((instruction, currentIndex) => currentIndex !== index)
        })
    }

    function handleSubmit() {
        const validIngredients = ingredients.filter((ingredient) => ingredient.name.trim())

        const validInstructions = instructions.filter((instruction) => instruction.trim())
        
        const newErrors: {
        name?: string;
        ingredients?: string;
        instructions?: string;
        } = {};

        if (!name.trim()) {
        newErrors.name = "Please enter a recipe name.";
        }

        if (validIngredients.length === 0) {
        newErrors.ingredients = "Please add at least one ingredient.";
        }

        if (validInstructions.length === 0) {
        newErrors.instructions = "Please add at least one instruction.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
        return;
        }
        
        const newRecipe: Recipe = {
            id: recipe?.id ?? crypto.randomUUID(),
            name,
            description,
            prepTime,
            cookTime,
            servings,
            category,
            ingredients: validIngredients,
            instructions: validInstructions,
        };

        onSubmit(newRecipe);
    }
    

return (
  <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:px-10">

    <header className="mb-10">
         <button
                  onClick={onCancel}
                  className="cursor-pointer mb-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-[#C94E27] transition-colors hover:text-[#A83E20] sm:text-base"
                >
                  <FaArrowLeft aria-hidden="true" />
                  Back to recipes
                </button>
      <h1 className="text-4xl font-semibold tracking-tight text-[#183C2B] sm:text-5xl">
        {recipe ? "Edit Recipe" : "Add a Recipe"}
      </h1>

      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#183C2B]/70 sm:text-base">
        {recipe
          ? "Make a few changes and keep your recipe collection up to date."
          : "Save a recipe to your personal collection."}
      </p>
    </header>

    <div className="space-y-6">

      <section className="rounded-2xl border border-[#183C2B]/10 bg-[#F8F5EF] p-5 sm:p-8">
        <div className="mb-7">
          <h2 className="text-2xl font-semibold text-[#C94E27]">
            About this recipe
          </h2>
        </div>

        <div className="space-y-5">

          <div className="space-y-2">
            <label htmlFor="recipe-name" className="text-sm font-medium text-[#183C2B]">
              Recipe name
            </label>
            <input
                id="recipe-name"
                type="text"
                value={name}
                onChange={(event) => {
                    const nextName = event.target.value;
                    setName(nextName);

                    if (nextName.trim()) {
                        setErrors((previousErrors) => ({
                        ...previousErrors,
                        name: undefined,
                        }));
                    }
                }}
                placeholder="e.g. Creamy Chicken & Rice"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "recipe-name-error" : undefined}
                className={`w-full rounded-xl border ${
                errors.name
                    ? "border-red-500"
                    : "border-[#183C2B]/15"
                } bg-white px-4 py-3 text-sm text-[#183C2B] outline-none transition focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10`}
            />
             {errors.name && (
                <p role="alert" className="mb-3 text-sm text-red-600">
                    {errors.name}
                </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="recipe-description" className="text-sm font-medium text-[#183C2B]">
              Description
            </label>
            <textarea
              id="recipe-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="What makes this recipe worth saving?"
              rows={3}
              className="w-full resize-y rounded-xl border border-[#183C2B]/15 bg-white px-4 py-3 text-sm text-[#183C2B] outline-none transition placeholder:text-[#183C2B]/40 focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <div className="space-y-2">
              <label htmlFor="prep-time" className="text-sm font-medium text-[#183C2B]">
                Prep time (minutes)
              </label>
              <input
                id="prep-time"
                type="number"
                min="0"
                value={prepTime}
                onChange={(event) => setPrepTime(Number(event.target.value))}
                className="w-full rounded-xl border border-[#183C2B]/15 bg-white px-4 py-3 text-sm text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="cook-time" className="text-sm font-medium text-[#183C2B]">
                Cook time (minutes)
              </label>
              <input
                id="cook-time"
                type="number"
                min="0"
                value={cookTime}
                onChange={(event) => setCookTime(Number(event.target.value))}
                className="w-full rounded-xl border border-[#183C2B]/15 bg-white px-4 py-3 text-sm text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="servings" className="text-sm font-medium text-[#183C2B]">
                Servings
              </label>
              <input
                id="servings"
                type="number"
                min="1"
                value={servings}
                onChange={(event) => setServings(Number(event.target.value))}
                className="w-full rounded-xl border border-[#183C2B]/15 bg-white px-4 py-3 text-sm text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="recipe-category" className="text-sm font-medium text-[#183C2B]">
                Category
              </label>
              <select
                id="recipe-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as RecipeCategory)}
                className="w-full cursor-pointer rounded-xl border border-[#183C2B]/15 bg-white px-4 py-3 text-sm capitalize text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
              >
                {recipeFormCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#183C2B]/10 bg-[#F8F5EF] p-5 sm:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-[#C94E27]">
            What you'll need
          </h2>
          <p className="mt-2 text-sm text-[#183C2B]/60">
            Add the ingredients and quantities for your recipe.
          </p>
        </div>

        <div  className="rounded-xl flex flex-col gap-4">
          {ingredients.map((ingredient) => (
            <div className="rounded-xl border border-[#183C2B]/10 bg-white p-4 flex items-center gap-2">
                <div
                    key={ingredient.id}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left "
                >
                    <div className="mb-3">
                        <label
                            htmlFor={`ingredient-name-${ingredient.id}`}
                            className="text-sm font-medium text-[#183C2B]"
                        >
                            Ingredient name
                        </label>
                        <input
                            id={`ingredient-name-${ingredient.id}`}
                            type="text"
                            value={ingredient.name}
                            placeholder="e.g. Chicken breast"
                            onChange={(event) => {
                                setIngredients((previousIngredients) =>
                                    previousIngredients.map((item) =>
                                        item.id === ingredient.id
                                            ? { ...item, name: event.target.value }
                                            : item
                                    )
                                );
                            }}
                            className="w-full rounded-lg border border-[#183C2B]/15 bg-[#F8F5EF] px-3 py-2.5 text-sm text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
                            />
                    </div>
                    <div className="mb-3">
                        <label
                            htmlFor={`ingredient-quantity-${ingredient.id}`}
                            className="text-sm font-medium text-[#183C2B]"
                        >
                            Quantity
                        </label>
                        <input
                            id={`ingredient-quantity-${ingredient.id}`}
                            type="number"
                            min="0"
                            step="any"
                            value={ingredient.quantity}
                            placeholder="e.g. 2, 0.5"
                            onChange={(event) => {
                                setIngredients((previousIngredients) =>
                                    previousIngredients.map((item) =>
                                        item.id === ingredient.id
                                            ? { ...item, quantity: Number(event.target.value) }
                                            : item
                                    )
                                );
                            }}
                            className="w-full rounded-lg border border-[#183C2B]/15 bg-[#F8F5EF] px-3 py-2.5 text-sm text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
                            />
                    </div>

                    <div className="mb-3">
                        <label
                            htmlFor={`ingredient-measurement-${ingredient.id}`}
                            className="text-sm font-medium text-[#183C2B]"
                        >
                            Measurement
                        </label>
                        <input
                            id={`ingredient-measurement-${ingredient.id}`}
                            type="text"
                            value={ingredient.unit}
                            placeholder="e.g. cup, grams"
                            onChange={(event) => {
                                setIngredients((previousIngredients) =>
                                    previousIngredients.map((item) =>
                                        item.id === ingredient.id
                                            ? { ...item, unit: event.target.value }
                                            : item
                                    )
                                );
                            }}
                            className="w-full rounded-lg border border-[#183C2B]/15 bg-[#F8F5EF] px-3 py-2.5 text-sm text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
                            />
                    </div>

                    <div className="mb-3">
                        <label
                            htmlFor={`ingredient-category-${ingredient.id}`}
                            className="text-sm font-medium text-[#183C2B]"
                        >
                            Category
                        </label>
                        <select 
                            id={`ingredient-category-${ingredient.id}`} 
                            className="w-full rounded-lg border border-[#183C2B]/15 bg-[#F8F5EF] px-3 py-2.5 text-sm text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
                            value={ingredient.category}
                            onChange={(event) => {
                                const nextCategory = event.target.value as IngredientCategory;

                                setIngredients((previousIngredients) =>
                                    previousIngredients.map((item) =>
                                    item.id === ingredient.id
                                        ? { ...item, category: nextCategory }
                                        : item
                                    )
                                );
                            }}
                        >
                            {ingredientCategories.map((category) => (
                                <option key={category.value} value={category.value}>
                                    {category.label}
                                </option>
                            ))}
                        </select>
                    </div>
                
                </div>
                <div>
                    <button
                        type="button"
                        onClick={() => removeIngredient(ingredient.id)}
                        aria-label={`Remove ${ingredient.name || "ingredient"}`}
                        className="cursor-pointer rounded-md p-2 text-[#183C2B]/50 transition hover:bg-red-50 hover:text-red-600"
                    >
                        <FiTrash2 size={18} />
                    </button>
                </div>
            
            </div>
            ))}
            {errors.ingredients && (
                <p role="alert" className="text-sm text-red-600">
                {errors.ingredients}
                </p>
            )}

          <button
            type="button"
            onClick={addIngredient}
            className="rounded-full bg-[#183C2B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#24543D]"
          >
            + Add Ingredient
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-[#183C2B]/10 bg-[#F8F5EF] p-5 sm:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-[#C94E27]">
            How to make the recipe
          </h2>
          <p className="mt-2 text-sm text-[#183C2B]/60">
            Add the instructions to follow for your recipe.
          </p>
        </div>

        <div  className="rounded-xl flex flex-col gap-4">
          {instructions.map((instruction, index) => (
            <div key={index} className="rounded-xl border border-[#183C2B]/10 bg-white p-4 flex flex-row gap-2">
                <div
                   
                    className="w-full"
                >
                    <div className="mb-3">
                        <label
                            htmlFor={`instruction-${index}`}
                            className="text-sm font-medium text-[#183C2B]"
                        >
                            {`#${index + 1}`}
                        </label>
                        <textarea
                            id={`instruction-${index}`}
                            value={instruction}
                            onChange={(event) =>
                                setInstructions((previousInstructions) =>
                                    previousInstructions.map((instruction, currentIndex) => {
                                        return currentIndex === index ? event.target.value : instruction;
                                    })
                                )
                            }
                            placeholder="e.g. Pre-head oven to 375 degrees"
                            className="w-full h-20 rounded-lg border border-[#183C2B]/15 bg-[#F8F5EF] px-3 py-2.5 text-sm text-[#183C2B] outline-none focus:border-[#183C2B] focus:ring-2 focus:ring-[#183C2B]/10"
                            />
                    </div>
                    {errors.instructions && (
                        <p role="alert" className="mb-3 text-sm text-red-600">
                            {errors.instructions}
                        </p>
                    )}
                </div>
                <div>
                    <button
                        type="button"
                        onClick={() => removeInstruction(index)}
                        className="cursor-pointer rounded-md p-2 text-[#183C2B]/50 transition hover:bg-red-50 hover:text-red-600"
                    >
                        <FiTrash2 size={18} />
                    </button>
                </div>
            </div>
            ))}
          <button
            type="button"
            onClick={addInstruction}
            className="rounded-full bg-[#183C2B] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#24543D]"
          >
            + Add Instruction
          </button>
        </div>
      </section>

    </div>

    <div className="mt-8 flex flex-col-reverse justify-end gap-3 sm:flex-row">
      <button
        type="button"
        onClick={onCancel}
        className="rounded-full border border-[#183C2B]/25 px-7 py-3 text-sm font-medium text-[#183C2B] transition hover:bg-[#183C2B]/5"
      >
        Cancel
      </button>

      <button
        type="button"
        onClick={handleSubmit}
        className="rounded-full bg-[#183C2B] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#24543D]"
      >
        Save Recipe
      </button>
    </div>

  </section>
);

}