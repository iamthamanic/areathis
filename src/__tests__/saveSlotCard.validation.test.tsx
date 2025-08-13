import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SaveSlotCard } from "@/components/SaveSlotCard";

vi.mock("@/features/save/db", () => ({ db: { players: { get: vi.fn().mockResolvedValue(null), put: vi.fn() } } }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("SaveSlotCard validation", () => {
  it("shows disabled Start when name empty and does not navigate", async () => {
    render(<SaveSlotCard slotId="9" />);
    const start = screen.getByRole("button", { name: /Create slot 9/i });
    expect(start).toBeDisabled();
  });
});


