import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Header from "../src/components/Header";

describe("Test Render Component", () => {
  it("header component", () => {
    render(<Header title="hello world!" />);
    expect(screen.getByTestId("title").textContent).toBe("hello world!");
  });
});
