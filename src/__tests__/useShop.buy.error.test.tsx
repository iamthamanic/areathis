import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useShop } from "@/features/inventory/hooks/useShop";

vi.mock("@/features/save/db", () => ({
  db: {
    players: {
      get: async (_id: string) => ({ id: "p1", gold: 100, name: "Hero", level: 1, xp: 0, classId: "c", stats: { str:1,agi:1,int:1,vit:1 }, createdAt: "", updatedAt: "" }),
      put: async () => { throw new Error("write fail"); },
    },
    inventory: { add: async () => void 0 },
    transaction: async (_m: string, _a: unknown, _b: unknown, fn: () => Promise<void>) => fn(),
  },
}));

describe("useShop buy error", () => {
  it("returns error when underlying write fails", async () => {
    const { result } = renderHook(() => useShop("p1"));
    const res = await result.current.buy({ id: "bat", name: "Bat", price: 5, slot: "Weapon", rarity: "Common" });
    expect(res.ok).toBe(false);
    expect(String(res.message)).toMatch(/write fail/i);
  });
});


