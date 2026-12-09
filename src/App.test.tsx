import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  it("shows only favourited recipes when the favourites filter is enabled", async () => {
    const user = userEvent.setup();

    render(<App />);

    const favoriteButton = screen.getByRole("button", {
      name: "Add Creamy Chicken & Rice to favorites",
    });

    await user.click(favoriteButton);

    const favoritesCheckbox = screen.getByRole("checkbox", {
      name: "Show favourites only",
    });

    await user.click(favoritesCheckbox);

    expect(
      screen.getByRole("button", {
        name: "Remove Creamy Chicken & Rice from favorites",
      }),
    ).toBeInTheDocument();

    expect(screen.queryByText("Easy Beef Tacos")).not.toBeInTheDocument();
  });
});
