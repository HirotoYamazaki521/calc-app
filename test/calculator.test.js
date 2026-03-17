const { add, subtract, multiply, divide, power } = require("../src/calculator");

describe("Calculator", () => {
  test("adds two numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("subtracts two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test("multiplies two numbers", () => {
    expect(multiply(2, 3)).toBe(6);
  });

  test("powers two numbers", () => {
    expect(power(2, 3)).toBe(8);
  });

  test("divides two numbers", () => {
    expect(divide(6, 3)).toBe(2);
  });

  test("throws error on division by zero", () => {
    expect(() => divide(6, 0)).toThrow("Division by zero");
  });
});
