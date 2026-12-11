
import type { Ingredient } from "../../types/recipe";

export function combineIngredients(
  ingredients: Ingredient[]
): Ingredient[] {
  return ingredients.reduce<Ingredient[]>((combinedIngredients, ingredient) => {
    const existingIngredient = combinedIngredients.find(
      (item) =>
        item.name.toLowerCase() === ingredient.name.toLowerCase() &&
        item.unit === ingredient.unit
    );

    if (existingIngredient) {
      return combinedIngredients.map((item) =>
        item.name.toLowerCase() === ingredient.name.toLowerCase() &&
        item.unit === ingredient.unit
          ? {
              ...item,
              quantity: item.quantity + ingredient.quantity,
            }
          : item
      );
    }

    return [...combinedIngredients, ingredient];
  }, []);
}


