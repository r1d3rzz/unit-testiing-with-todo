import { render, renderHook, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
  TodoContextProvider,
  useTodoContext,
} from "../src/context/TodoContext";
import "@testing-library/jest-dom/vitest";
import "@testing-library/user-event";
import TodoSection from "../src/components/TodoSection";
import React, { act } from "react";
import userEvent from "@testing-library/user-event";

describe("Test Render Component", () => {
  it("initial todo section", () => {
    render(
      <TodoContextProvider>
        <TodoSection />
      </TodoContextProvider>,
    );

    expect(screen.getByText("Empty Todo")).toBeInTheDocument();
  });

  it("add todo data, filter and search data", async () => {
    render(
      <TodoContextProvider>
        <TodoSection />
      </TodoContextProvider>,
    );

    // initial state
    expect(screen.getByText("Empty Todo")).toBeInTheDocument();

    // add todo
    const input = screen.getByTestId("input");
    const submitBtn = screen.getByTestId("submitBtn");

    await userEvent.type(input, "hello world!");
    await userEvent.click(submitBtn);

    expect(screen.getByText("hello world!")).toBeInTheDocument();

    // filter todo
    const filter = screen.getByTestId("filter");
    await userEvent.selectOptions(filter, "complete");
    expect(screen.getByText("Empty Todo")).toBeInTheDocument();

    await userEvent.selectOptions(filter, "pending");
    expect(screen.getByText("hello world!")).toBeInTheDocument();

    // search todo
    const search = screen.getByTestId("search");
    await userEvent.selectOptions(filter, "pending");
    await userEvent.type(search, "!");
    expect(screen.getByText("hello world!")).toBeInTheDocument();

    await userEvent.type(search, "!");
    expect(screen.queryByText("hello world!")).not.toBeInTheDocument();
  });
});
