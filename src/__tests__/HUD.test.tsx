import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { HUD } from "@/components/HUD";

vi.mock("@/hooks/useActivePlayer", () => ({ useActivePlayer: () => ({ player: { xp: 120 }, loading: false, error: null }) }));

describe("HUD", () => {
  it("renders level and xp to next", () => {
    render(<HUD />);
    expect(screen.getByText(/LVL:/)).toBeInTheDocument();
    expect(screen.getByText(/XP to next:/)).toBeInTheDocument();
  });
});


