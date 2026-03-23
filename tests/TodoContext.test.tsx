import { describe, it, expect } from "vitest";
import {
  TodoContextProvider,
  useTodoContext,
} from "../src/context/TodoContext";
import React, { act } from "react";
import { renderHook } from "@testing-library/react";

describe("Test Context", () => {
  it("test todo context", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <TodoContextProvider>{children}</TodoContextProvider>
    );

    const { result } = renderHook(() => useTodoContext(), {
      wrapper,
    });

    expect(result.current.todos).toHaveLength(0);
    act(() => {
      result.current.addTodo("hello world!");
    });
    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].text).toBe("hello world!");
    act(() => {
      result.current.toggleTodo(result.current.todos[0].id);
    });
    expect(result.current.todos[0].isDone).toBeTruthy();
  });
});
