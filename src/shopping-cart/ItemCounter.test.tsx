import { fireEvent, render, screen } from "@testing-library/react";
import { test, describe, expect } from "vitest";
import { ItemCounter } from "./ItemCounter";

describe("ItemCounter", () => {
  test("Should render with default values", () => {
    const name = "Test item";
    render(<ItemCounter name={name} />);

    expect(screen.getByText(name)).not.toBeNull();
    expect(screen.getByText(name)).toBeDefined();
  });

  test("Should render with custom quantity", () => {
    const name = "Test item";
    const quantity = 10;
    render(<ItemCounter name={name} quantity={quantity} />);

    expect(screen.getByText(quantity)).toBeDefined();
  });

  test("Should increase count when +1 button is pressed", () => {
    render(<ItemCounter name={"Test item"} quantity={1} />);

    const [buttonAdd] = screen.getAllByRole("button");
    fireEvent.click(buttonAdd);

    expect(screen.getByText("2")).toBeDefined();
  });

  test("Should decrease count when -1 button is pressed", () => {
    const quantity = 5;
    render(<ItemCounter name={"Test item"} quantity={quantity} />);

    const [, buttonSubtract] = screen.getAllByRole("button");
    fireEvent.click(buttonSubtract);

    expect(screen.getByText("4")).toBeDefined();
  });

  test("Should not decrease count when -1 button is pressed and quantity is 1", () => {
    const quantity = 1;
    render(<ItemCounter name={"Test item"} quantity={quantity} />);

    const [, buttonSubtract] = screen.getAllByRole("button");
    fireEvent.click(buttonSubtract);

    expect(screen.getByText("1")).toBeDefined();
  });

  test("Should change to red when count is 1", () => {
    const quantity = 1;
    const name = "Test Item";
    render(<ItemCounter name={name} quantity={quantity} />);

    const itemText = screen.getByText(name);

    expect(itemText.style.color).toBe("red");
  });

  test("Should change to black when count is greater than 1", () => {
    const quantity = 2;
    const name = "Test Item";
    render(<ItemCounter name={name} quantity={quantity} />);

    const itemText = screen.getByText(name);

    expect(itemText.style.color).toBe("black");
  });
});
