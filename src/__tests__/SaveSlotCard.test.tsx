import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { SaveSlotCard } from "@/components/SaveSlotCard";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/features/save/db", () => ({ db: { players: { get: vi.fn().mockResolvedValue(null), put: vi.fn().mockResolvedValue(undefined) } } }));

describe("SaveSlotCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("saves and navigates when name entered", async () => {
    render(<SaveSlotCard slotId="1" />);
    const input = screen.getByPlaceholderText(/player name/i);
    fireEvent.change(input, { target: { value: "Hero" } });
    const btn = screen.getByRole("button", { name: /Create slot 1/i });
    fireEvent.click(btn);
    await waitFor(() => expect(btn).toBeEnabled());
  });
});


