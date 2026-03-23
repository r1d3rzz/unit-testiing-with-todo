import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeAll, vi } from "vitest";
import useFetch from "../src/hooks/useFetch";

const mockFetch = vi.fn();
globalThis.fetch = mockFetch;

describe("Hooks Testing", () => {
  beforeAll(() => {
    vi.clearAllMocks();
  });

  it("test useFetch hook for get data with success", async () => {
    const fakeData = { message: "this is fake data" };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => fakeData,
    });

    const { result } = renderHook(() => useFetch("https://test.api"));
    expect(result.current.loading).toBeTruthy();
    expect(result.current.error).toBeNull();
    await waitFor(() => {
      expect(result.current.loading).toBeFalsy();
    });
    expect(result.current.data).toBe(fakeData);
    expect(result.current.error).toBeNull();
  });

  it("test useFetch hook for get error with fail", async () => {
    mockFetch.mockRejectedValueOnce(new Error("cannot fetch Api"));

    const { result } = renderHook(() => useFetch("https://test.api"));
    expect(result.current.loading).toBeTruthy();
    expect(result.current.error).toBeNull();
    await waitFor(() => {
      expect(result.current.loading).toBeFalsy();
    });
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBe("cannot fetch Api");
  });
});
