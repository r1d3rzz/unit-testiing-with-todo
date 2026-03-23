import { describe, it, expect } from "vitest";
import sum from "../src/utils/sum";

describe("Test Utils functions", () => {
  it("test sum function", () => {
    expect(sum(1, 2)).toEqual(3);
  });
});
