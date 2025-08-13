import { multiply } from "./app";
import { describe, expect, it } from "vitest";

describe ("multiply function", () => {
  it("should multiply two numbers correctly", () => {
    expect(multiply(2, 2)).toBe(4);
  });
  it("shoudl multiply negative numbers correctly", () => {
    expect(multiply(-2, 4)).toBe(-8);
  });
  it("shoudl return 0, if one argument is 0", () => {
    expect(multiply(2, 0)).toBe(0);
  });
});