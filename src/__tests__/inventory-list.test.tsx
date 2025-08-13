import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { InventoryList } from "@/features/inventory/InventoryList";

vi.mock("@/features/save/db", () => ({
  db: {
    inventory: {
      toArray: async () => [
        { id: "i1", slot: "Weapon", rarity: "Common", qty: 1, meta: { name: "Bat", buyPrice: 25 } },
      ],
    },
  },
}));

describe("InventoryList", () => {
  it("renders items and triggers onSell", async () => {
    const onSell = vi.fn();
    render(<InventoryList onSell={onSell} />);
    const sellBtn = await screen.findByRole("button", { name: /sell-i1/i });
    fireEvent.click(sellBtn);
    expect(onSell).toHaveBeenCalledWith("i1", 25);
  });
});


