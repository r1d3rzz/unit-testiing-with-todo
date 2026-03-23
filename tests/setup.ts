import { afterAll, vi } from "vitest";
import { cleanup } from "@testing-library/react";

afterAll(() => {
  cleanup();
  vi.clearAllMocks();
});
