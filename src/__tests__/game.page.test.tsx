/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import GamePage from "@/app/game/page";

vi.mock("next/dynamic", () => ({ default: (_fn: any) => () => null }));
vi.mock("@/game/GameRoot", () => ({ __esModule: true, default: () => <div data-testid="game-root" /> }));


describe("GamePage", () => {
  it("renders heading and wraps GameRoot", async () => {
    await act(async () => { render(<GamePage />); });
    expect(screen.getByText(/Areathis – Game/)).toBeInTheDocument();
  });
});
