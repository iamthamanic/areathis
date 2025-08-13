import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SaveSlotCard } from "@/components/SaveSlotCard";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/features/save/db", () => ({ db: { players: { get: vi.fn().mockResolvedValue({
  id: "slot-1",
  name: "Hero",
  level: 3,
  xp: 200,
  classId: "Swordsman",
  stats: { str: 5, agi: 5, int: 1, vit: 5 },
  gold: 0,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}), put: vi.fn() } } }));

describe("SaveSlotCard Continue", () => {
  it("shows Continue when slot exists and navigates on click", async () => {
    render(<SaveSlotCard slotId="1" />);
    const btn = await screen.findByRole("button", { name: /continue/i });
    fireEvent.click(btn);
    expect(push).toHaveBeenCalledWith("/game");
  });
});
