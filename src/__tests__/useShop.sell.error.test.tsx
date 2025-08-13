import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useShop } from "@/features/inventory/hooks/useShop";

vi.mock("@/features/save/db", () => ({
  db: {
    players: {
      get: async (_id: string) => ({ id: "p1", gold: 0, name: "Hero", level: 1, xp: 0, classId: "c", stats: { str:1,agi:1,int:1,vit:1 }, createdAt: "", updatedAt: "" }),
      put: async () => void 0,
    },
    inventory: {
      get: async (_id: string) => null,
      delete: async () => void 0,
    },
    transaction: async (_m: string, _a: unknown, _b: unknown, fn: () => Promise<void>) => fn(),
  },
}));

describe("useShop sell item not found", () => {
  it("returns error when inventory item is missing", async () => {
    const { result } = renderHook(() => useShop("p1"));
    const res = await result.current.sell("missing", 10);
    expect(res.ok).toBe(false);
    expect(res.message).toMatch(/Item not found/i);
  });
});


