import type { Recipe } from "../../types/recipe";

export interface RecipeDetailsProps {
    recipe: Recipe;
    favorited: boolean;
    toggleFavorite: (recipeId: string) => void;
    goBack: () => void;
}

export function RecipeDetails({ recipe, favorited, toggleFavorite, goBack }: RecipeDetailsProps ) {

    const totalTime = recipe.prepTime + recipe.cookTime;

    return (
        <section className="max-w-6xl mx-auto p-4">
            <button
                className="mb-4 bg-slate-700 text-white px-4 py-2 rounded hover:bg-slate-900 cursor-pointer"
                onClick={goBack}>
                Back to recipes
            </button>
            <div>
                {recipe.image && (
                    <img src={recipe.image} alt={recipe.name}  className="w-full h-64 object-cover rounded-lg border border-[#e5e5ea]" />
                )}
                <button aria-label={
                    `${favorited ? "Remove" : "Add"} ${recipe.name} ${favorited ? "from" : "to"} favorites`}
                    aria-pressed={favorited}
                    onClick={() => toggleFavorite(recipe.id)}>
                    {favorited ? "Favorited" : "Add to Favorites"}
                </button>
            
            <h1 className="text-3xl">{recipe.name}</h1>
            
            <p>{recipe.description}</p>

            </div>
            <div className="flex flex-col gap-4 mt-4 sm:flex-row">
                <div>
                    Prep Time: {recipe.prepTime} minutes
                </div>
                <div>Cook Time: {recipe.cookTime} minutes</div>
                <div>Total Time: {totalTime} minutes</div>
                <div>Serving: {recipe.servings}</div>
            </div>
            <div className="mt-4 flex flex-col gap-4 md:flex-row">
                <div className="md:w-1/4">
                    <h2 className="text-2xl my-4">Ingredients</h2>
                    <ul className="list-disc list-inside">
                        {recipe.ingredients.map((ingredient) => <li key={ingredient.id}>{ingredient.quantity} {ingredient.unit} {ingredient.name} </li>)}
                    </ul>
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-2xl my-4">Instructions</h2>
                    <ol className="list-decimal list-inside">
                        {recipe.instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}
                    </ol>
                </div>
            </div>
        </section>
    );
}