import React from "react";
import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useActivePlayer } from "@/hooks/useActivePlayer";

vi.mock("@/lib/circuitBreaker", () => ({
  CircuitBreaker: vi.fn().mockImplementation(() => ({ exec: () => Promise.reject(new Error("DB explode")) })),
}));

describe("useActivePlayer error and loading", () => {
  it("exposes loading then error on DB failure", async () => {
    const { result } = renderHook(() => useActivePlayer());
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(String(result.current.error)).toMatch(/DB explode/);
  });
});


