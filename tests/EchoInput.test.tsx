import { describe, it, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import EchoInput from "../src/components/EchoInput";
import "@testing-library/user-event";
import userEvent from "@testing-library/user-event";

describe("Test Render Component", () => {
  it("EchoInput component", () => {
    render(<EchoInput />);
    expect(screen.getByTestId("output").textContent).toBe("");
  });

  it("EchoInput component with input data", async () => {
    render(<EchoInput />);

    const input = screen.getByTestId("input");
    const submitBtn = screen.getByTestId("submitBtn");

    await userEvent.type(input, "hello world!");
    await userEvent.click(submitBtn);
    expect(screen.getByTestId("output").textContent).toBe("hello world!");
  });
});
