import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Shop } from "@/features/inventory/Shop";

vi.mock("@/features/save/db", () => {
  const players = new Map<string, { id: string; gold: number }>();
  players.set("p1", { id: "p1", gold: 100 });
  return {
    db: {
      players: {
        get: async (id: string) => players.get(id) ?? null,
        put: async (p: unknown) => new Promise((_r) => setTimeout(() => _r(undefined), 50)),
      },
      inventory: { add: async (_i: { id: string }) => undefined },
      transaction: async (_m: string, _a: unknown, _b: unknown, fn: () => Promise<void>) => fn(),
    },
  };
});

describe("Shop busy state", () => {
  it("disables buy button while busy", async () => {
    const catalog: Array<{ id: string; name: string; price: number; slot: "Weapon"; rarity: "Common" }> = [
      { id: "bat", name: "Bat", price: 5, slot: "Weapon", rarity: "Common" },
    ];
    render(<Shop activePlayerId="p1" catalog={catalog as unknown as Array<{ id: string; name: string; price: number; slot: "Weapon"; rarity: "Common" }>} />);
    const btn = await screen.findByRole("button", { name: /buy-bat/i });
    await act(async () => { fireEvent.click(btn); });
    expect(btn.className).toMatch(/btn-disabled/);
  });
});


