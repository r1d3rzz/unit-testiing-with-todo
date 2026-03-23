import { describe, it, expect } from "vitest";
import { renderHook, screen } from "@testing-library/react";
import useCounter from "../src/hooks/useCounter";
import { act } from "react";

describe("Hooks Testing", () => {
  it("test useCounter hook with initial value 0", () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toEqual(0);
  });

  it("test useCounter hook with initial value 5", () => {
    const { result } = renderHook(() => useCounter(5));
    expect(result.current.count).toEqual(5);
  });

  it("test useCounter hook with increment action", () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toEqual(1);
  });

  it("test useCounter hook with decrement action", () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.decrement();
    });
    expect(result.current.count).toEqual(-1);
  });
});
