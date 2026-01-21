import { describe, expect, test } from "vitest";
import { add, divide, multiply, subtract } from "./math.helper";

describe("Add", () => {
  test("Should add two positive numbers", () => {
    // ! 1. Arrange
    const a = 1;
    const b = 2;

    // ! 2. Act
    const result = add(a, b);

    // ! 3. Assert
    expect(result).toBe(a + b);
  });

  test("Should add two negative numbers", () => {
    const a = -7;
    const b = -11;

    const result = add(a, b);

    expect(result).toBe(a + b);
  });
});

describe("Subtract", () => {
  test("Should subtract two positive numbers", () => {
    const a = 1;
    const b = 2;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
  });

  test("Should subtract two negative numbers", () => {
    const a = -7;
    const b = -11;

    const result = subtract(a, b);

    expect(result).toBe(a - b);
  });
});

describe("Multiply", () => {
  test("Should multiply two positive numbers", () => {
    const a = 1;
    const b = 2;

    const result = multiply(a, b);

    expect(result).toBe(a * b);
  });

  test("Should multiply two negative numbers", () => {
    const a = -7;
    const b = -11;

    const result = multiply(a, b);

    expect(result).toBe(a * b);
  });
});

describe("Divide", () => {
  test("Should divide two positive numbers", () => {
    const a = 1;
    const b = 2;

    const result = divide(a, b);

    expect(result).toBe(a / b);
  });
});
