import { test, describe, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import { MyAwesomeApp } from "./MyAwesomeApp";

describe("MyAwesomeApp", () => {
  test("Should render firstName and lastName", () => {
    const { container } = render(<MyAwesomeApp />);
    // screen.debug();

    const h1 = container.querySelector("h1");
    const h3 = container.querySelector("h3");

    expect(h1?.innerHTML).toContain("Mauricio");
    expect(h3?.innerHTML).toContain("Covarrubias");
  });

  test("Should render firstName and lastName - screen", () => {
    render(<MyAwesomeApp />);
    screen.debug();

    const h1 = screen.getByTestId("first-name-title");
    expect(h1.innerHTML).toContain("Mauricio");
  });

  test("Should match snapshot", () => {
    const { container } = render(<MyAwesomeApp />);
    expect(container).toMatchSnapshot();
  });

  test("Should match snapshot", () => {
    render(<MyAwesomeApp />);
    expect(screen.getByTestId("div-app")).toMatchSnapshot();
  });
});
