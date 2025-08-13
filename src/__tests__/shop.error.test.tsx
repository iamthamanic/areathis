import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Shop } from "@/features/inventory/Shop";

vi.mock("@/features/save/db", () => {
  const players = new Map<string, { id: string; gold: number }>();
  players.set("p1", { id: "p1", gold: 10 });
  const inventory = new Map<string, { id: string }>();
  return {
    db: {
      players: {
        get: async (id: string) => players.get(id) ?? null,
        put: async (_p: unknown) => { throw new Error("write fail"); },
      },
      inventory: {
        add: async (_i: { id: string }) => void inventory.set("x", { id: "x" }),
        get: async (id: string) => inventory.get(id) ?? null,
        delete: async (id: string) => void inventory.delete(id),
      },
      transaction: async (_mode: string, _a: unknown, _b: unknown, fn: () => Promise<void>) => fn(),
    },
  };
});

describe("Shop error state", () => {
  it("shows error when buy fails", async () => {
    const catalog: Array<{ id: string; name: string; price: number; slot: "Weapon"; rarity: "Common" }> = [
      { id: "bat", name: "Bat", price: 5, slot: "Weapon", rarity: "Common" },
    ];
    render(<Shop activePlayerId="p1" catalog={catalog as unknown as Array<{ id: string; name: string; price: number; slot: "Weapon"; rarity: "Common" }>} />);
    const btn = await screen.findByRole("button", { name: /buy-bat/i });
    await act(async () => { fireEvent.click(btn); await new Promise(r => setTimeout(r, 10)); });
    expect(screen.getByText(/write fail/i)).toBeInTheDocument();
  });
});


