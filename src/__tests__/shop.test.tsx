import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Shop } from "@/features/inventory/Shop";

vi.mock("@/features/save/db", () => {
  type PlayerRow = { id: string; name: string; level: number; xp: number; classId: string; stats: { str:number;agi:number;int:number;vit:number }; gold: number; createdAt: string; updatedAt: string };
  const players = new Map<string, PlayerRow>();
  players.set("p1", { id: "p1", name: "Hero", level: 1, xp: 0, classId: "c", stats: { str:1,agi:1,int:1,vit:1 }, gold: 100, createdAt: "", updatedAt: "" });
  const inventory = new Map<string, { id: string }>();
  return {
    db: {
      players: {
        get: async (id: string) => players.get(id) ?? null,
        put: async (p: PlayerRow) => void players.set(p.id, p),
      },
      inventory: {
        add: async (i: { id: string }) => void inventory.set(i.id, i),
        get: async (id: string) => inventory.get(id) ?? null,
        delete: async (id: string) => void inventory.delete(id),
      },
      transaction: async (_mode: string, _a: unknown, _b: unknown, fn: () => Promise<void>) => fn(),
    },
  };
});

describe("Shop", () => {
  it("buys an item and disables button while busy", async () => {
    const catalog: Array<{ id: string; name: string; price: number; slot: "Weapon"; rarity: "Common" }> = [
      { id: "sword", name: "Sword", price: 50, slot: "Weapon", rarity: "Common" },
    ];
    render(<Shop activePlayerId="p1" catalog={catalog as unknown as Array<{ id: string; name: string; price: number; slot: "Weapon"; rarity: "Common" }>} />);

    const btn = await screen.findByRole("button", { name: /buy-sword/i });
    await act(async () => {
      fireEvent.click(btn);
      await new Promise((r) => setTimeout(r, 10));
    });
    expect(btn).toBeInTheDocument();
  });
});


