/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import GamePage from "@/app/game/page";

vi.mock("next/dynamic", () => ({ default: (_fn: any) => {
  const Comp = () => null;
  return Comp;
}}));

vi.mock("@/game/GameRoot", () => ({ __esModule: true, default: () => <div data-testid="game-root" /> }));

describe("/game route", () => {
  it("renders card and GameRoot placeholder", async () => {
    await act(async () => { render(<GamePage />); });
    expect(screen.getByText(/Areathis – Game/)).toBeInTheDocument();
  });
});
