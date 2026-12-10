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
});
