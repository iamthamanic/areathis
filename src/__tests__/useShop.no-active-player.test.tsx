import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useShop } from "@/features/inventory/hooks/useShop";

describe("useShop no active player", () => {
  it("returns error when activePlayerId is null", async () => {
    const { result } = renderHook(() => useShop(null));
    const res = await result.current.buy({ id: "x", name: "X", price: 1, slot: "Weapon", rarity: "Common" });
    expect(res.ok).toBe(false);
    expect(res.message).toMatch(/No active player/i);
  });
});


