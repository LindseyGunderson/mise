
import type { Ingredient, IngredientCategory } from "../../types/recipe";

export function isSameIngredient(
  first: Ingredient,
  second: Ingredient
): boolean {
  return first.name.toLowerCase() === second.name.toLowerCase() && first.unit === second.unit
}

export function combineIngredients(
  ingredients: Ingredient[]
): Ingredient[] {
  return ingredients.reduce<Ingredient[]>((combinedIngredients, ingredient) => {
    const existingIngredient = combinedIngredients.find(
      (item) =>
        isSameIngredient(item, ingredient)
    );

    if (existingIngredient) {
      return combinedIngredients.map((item) =>
        isSameIngredient(item, ingredient)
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

export function groupIngredientsByCategory(
  ingredients: Ingredient[]
  ): Record<IngredientCategory, Ingredient[]> {
    return ingredients.reduce(
      (groups, ingredient) => {
      groups[ingredient.category].push(ingredient);
      return groups;
    },
    {
      produce: [],
      meat: [],
      dairy: [],
      pantry: [],
      frozen: [],
      bakery: [],
      other: [],
    } as Record<IngredientCategory, Ingredient[]>
  )
}

export function formatQuantity(quantity: number): string {
  const wholeNumber = Math.floor(quantity);
  const decimal = quantity - wholeNumber;

  const fractions: Record<string, string> = {
    "0.25": "¼",
    "0.33": "⅓",
    "0.50": "½",
    "0.67": "⅔",
    "0.75": "¾",
  }
  if(decimal === 0) {
    return wholeNumber.toString();
  }

  const fraction = fractions[decimal.toFixed(2)];

  if(!fraction) {
    return quantity.toString();
  }

  return wholeNumber > 0 ? `${wholeNumber} ${fraction}` : fraction;
}

