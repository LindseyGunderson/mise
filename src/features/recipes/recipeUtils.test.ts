import { describe, it, expect } from "vitest";
import { matchCategory, matchesRecipe } from "./recipeUtils";
import type { Recipe, Ingredient } from "../../types/recipe";

const testIngredient: Ingredient = {
  id: "rice",
  name: "Rice",
  quantity: 2,
  unit: "cups",
  category: "pantry",
};

const recipe: Recipe = {
  id: "test-chicken",
  name: "Test Chicken Recipe",
  description: "A recipe for testing",
  prepTime: 10,
  cookTime: 20,
  servings: 2,
  category: "chicken",
  ingredients: [testIngredient],
  instructions: [],
};

const beefRecipe: Recipe = {
  ...recipe,
  category: "beef",
  description: "Simple comfortable weeknight tacos with seasoned beef and fresh toppings."
};


// match category test cases
describe("matchCategory", () => {
  it("returns true when the recipe category matches", () => {
        const result = matchCategory(recipe, "chicken")
        expect(result).toBe(true)
    });

     it("returns false when the recipe category does not match", () => {
        const result = matchCategory(beefRecipe, "chicken")
        expect(result).toBe(false)
    });

     it("returns true when the selected category is all", () => {
        const result = matchCategory(recipe, "all")
        expect(result).toBe(true)
    });
});


// matches recipe test cases
describe("matchesRecipe", () => {
  it("returns true when the search term matches the recipe name", () => {
    const result = matchesRecipe(recipe, "chicken");
    expect(result).toBe(true);
  });

  it("returns true when the search term matches the recipe description", () => {
    const result = matchesRecipe(beefRecipe, "comfort");
    expect(result).toBe(true);
  });

  it("returns true when the search term matches a recipe ingredient", () => {
    const result = matchesRecipe(recipe, "rice");
    expect(result).toBe(true);
  });

    it("returns true when the search is case-insensitive", () => {
    const result = matchesRecipe(recipe, "CHICKEN");
    expect(result).toBe(true);
  });

  it("returns true when the search term is an empty string", () => {
    const result = matchesRecipe(recipe, "");
    expect(result).toBe(true);
  });

  it("returns true when the search term contains only whitespace", () => {
    const result = matchesRecipe(recipe, " ");
    expect(result).toBe(true);
  });

  it("returns false when the search term has no match", () => {
    const result = matchesRecipe(recipe, "pizza");
    expect(result).toBe(false);
  });
});
