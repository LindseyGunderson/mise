import type { Recipe, RecipeCategory } from "../../types/recipe";
import { useState } from "react";
import { recipeFormCategories } from "./recipeCategories";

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

    return (
        <section>
            <h1>{recipe ? "Edit" : "Add"} Recipe</h1>

            <div>
                <label htmlFor="recipe-name">Recipe Name</label>
                <input
                    id="recipe-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter recipe name"
                />

                <label htmlFor="recipe-description">Recipe Description</label>
                <textarea
                    id="recipe-description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Describe your recipe..."
                />

                <label htmlFor="prep-time">Prep Time</label>
                <input 
                    id="prep-time"
                    type="number" 
                    value={prepTime} 
                    onChange={(event) => setPrepTime(Number(event.target.value))}
                    placeholder="Prep Time for meal"
                />

                <label htmlFor="cook-time">Cook Time</label>
                <input 
                    id="cook-time"
                    type="number" 
                    value={cookTime} 
                    onChange={(event) => setCookTime(Number(event.target.value))}
                    placeholder="Cook Time for meal"
                />

                <label htmlFor="servings">Servings</label>
                <input 
                    id="servings"
                    type="number" 
                    value={servings} 
                    onChange={(event) => setServings(Number(event.target.value))}
                    placeholder="Serving size for meal"
                />

                <label htmlFor="recipe-category">Category</label>
                <select
                    id="recipe-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value as RecipeCategory)}>

                    {recipeFormCategories.map((category) => 
                        <option 
                            key={category}
                            value={category}>
                                { category }
                        </option>
                    )}
                </select>
            </div>


            <button type ="button" onClick={onCancel}>
                Cancel
            </button>
        </section>
    )
}