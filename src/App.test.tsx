import { describe, it, expect, afterEach } from "vitest";
import { cleanup } from "@testing-library/react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {

  afterEach(() => {
    cleanup();
  });

  it("shows only favorited recipes when the favorites filter is enabled", async () => {
    const user = userEvent.setup();

    render(<App />);

    const favoriteButton = screen.getByRole("button", {
      name: "Add Creamy Chicken & Rice to favorites",
    });

    await user.click(favoriteButton);

    const favoritesCheckbox = screen.getByRole("checkbox", {
      name: "Show favorites only",
    });

    await user.click(favoritesCheckbox);

    expect(
      screen.getByRole("button", {
        name: "Remove Creamy Chicken & Rice from favorites",
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText("Easy Beef Tacos")).not.toBeInTheDocument();
  });

  it("removes an unfavorited recipe from the favorites filter", async () => {

    const user = userEvent.setup();

    render(<App />);

    const favoriteButton = screen.getByRole("button", {
      name: "Add Creamy Chicken & Rice to favorites",
    });

    await user.click(favoriteButton);

    const favoritesCheckbox = screen.getByRole("checkbox", {
      name: "Show favorites only",
    });

    await user.click(favoritesCheckbox);

    const unfavoriteButton = screen.getByRole("button", { 
      name: "Remove Creamy Chicken & Rice from favorites", 
    });

    await user.click(unfavoriteButton);
    
    expect(
      screen.queryByText("Creamy Chicken & Rice",
      )).not.toBeInTheDocument();
  });

  it("shows recipe details when a recipe is clicked", async () => {
    const user = userEvent.setup()

    render(<App />)

    const favoriteButton = screen.getByRole("button", {
      name: "Add Creamy Chicken & Rice to favorites",
    });

    const recipeCard = favoriteButton.closest("article");

    expect(recipeCard).not.toBeNull();

    await user.click(recipeCard!);

    expect(screen.getByRole("heading", {
      name: "Creamy Chicken & Rice",
    })).toBeInTheDocument();

    expect(
      screen.getByText("2 pieces Chicken breast", {
        exact: true,
      }),
    ).toBeInTheDocument();

  })

  it("returns to the recipe collection when the back button is clicked", async () => {
    const user = userEvent.setup();

    render(<App />);

    // Open a recipe
    const favoriteButton = screen.getByRole("button", {
          name: "Add Creamy Chicken & Rice to favorites",
        });

    const recipeCard = favoriteButton.closest("article");

    expect(recipeCard).not.toBeNull();

    await user.click(recipeCard!);

    // Find and click the back button
    const backButton = screen.getByRole("button", {
          name: "Back to recipes",
        });

    // Verify the recipe collection is visible again
    await user.click(backButton);

    expect(
      screen.getByRole("heading", {
        name: "Creamy Chicken & Rice",
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("button", {
        name: "Back to recipes",
      }),
    ).not.toBeInTheDocument();
  });

  it("shows the existing favorite state when opening recipe details", async () => {
    const user = userEvent.setup();

    render(<App />);

    const favoriteButton = screen.getByRole("button", {
      name: "Add Creamy Chicken & Rice to favorites",
    });

    await user.click(favoriteButton);

    const recipeCard = favoriteButton.closest("article");

    expect(recipeCard).not.toBeNull();

    await user.click(recipeCard!);

    expect(
      screen.getByRole("button", {
        name: "Remove Creamy Chicken & Rice from favorites",
      }),
    ).toHaveAttribute("aria-pressed", "true");
  });


it("allows users to toggle favorites from the recipe details page", async () => {
  const user = userEvent.setup();

  render(<App />);

  const favoriteButton = screen.getByRole("button", {
    name: "Add Creamy Chicken & Rice to favorites",
  });

  const recipeCard = favoriteButton.closest("article");

  expect(recipeCard).not.toBeNull();

  await user.click(recipeCard!);

  const addFavoriteButton = screen.getByRole("button", {
    name: "Add Creamy Chicken & Rice to favorites",
  });

  await user.click(addFavoriteButton);

  expect(addFavoriteButton).toHaveAttribute("aria-pressed", "true");

  const removeFavoriteButton = screen.getByRole("button", {
    name: "Remove Creamy Chicken & Rice from favorites",
  });

  await user.click(removeFavoriteButton);

  expect(
    screen.getByRole("button", {
      name: "Add Creamy Chicken & Rice to favorites",
    }),
  ).toHaveAttribute("aria-pressed", "false");
});

});
