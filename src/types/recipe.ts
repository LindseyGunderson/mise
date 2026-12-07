export type RecipeCategory =
| "chicken"
| "beef"
| "pasta"
| "vegetarian"
| "soup"
| "other";

export type IngredientCategory =
| "produce"
| "meat"
| "dairy"
| "pantry"
| "frozen"
| "bakery"
| "other";

export interface Ingredient {
id: string;
name: string;
quantity: number;
unit: string;
category: IngredientCategory;
}

export interface Recipe {
id: string;
name: string;
description: string;
image?: string;
prepTime: number;
cookTime: number;
servings: number;
category: RecipeCategory;
ingredients: Ingredient[];
instructions: string[];
}