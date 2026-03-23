import { describe, it, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import CounterSection from "../src/components/CounterSection";
import "@testing-library/user-event";

describe("Test Render Component", () => {
  it("CounterSection component", () => {
    render(<CounterSection />);
    expect(screen.getByTestId("count").textContent).toBe("0");
  });

  it("test increment action btn", () => {
    render(<CounterSection />);
    fireEvent.click(screen.getByTestId("+"));
    expect(screen.getByTestId("count").textContent).toBe("1");
  });

  it("test decrement action btn", () => {
    render(<CounterSection />);
    fireEvent.click(screen.getByTestId("-"));
    expect(screen.getByTestId("count").textContent).toBe("-1");
  });
});
