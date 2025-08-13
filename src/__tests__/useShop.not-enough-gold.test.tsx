import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useShop } from "@/features/inventory/hooks/useShop";

vi.mock("@/features/save/db", () => ({
  db: {
    players: {
      get: async (_id: string) => ({ id: "p1", gold: 10, name: "Hero", level: 1, xp: 0, classId: "c", stats: { str:1,agi:1,int:1,vit:1 }, createdAt: "", updatedAt: "" }),
      put: async () => void 0,
    },
    inventory: {
      add: async () => void 0,
    },
    transaction: async (_mode: string, _a: unknown, _b: unknown, fn: () => Promise<void>) => fn(),
  },
}));

describe("useShop not enough gold", () => {
  it("returns error result when player gold is insufficient", async () => {
    const { result } = renderHook(() => useShop("p1"));
    const res = await result.current.buy({ id: "expensive", name: "Exp", price: 50, slot: "Weapon", rarity: "Common" });
    expect(res.ok).toBe(false);
    expect(res.message).toMatch(/Not enough gold/i);
  });
});


