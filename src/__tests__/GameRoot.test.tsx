import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";

vi.mock("phaser", () => ({
  __esModule: true,
  default: {},
  Game: vi.fn().mockImplementation(() => ({ destroy: vi.fn() })),
  Scale: { FIT: 1, CENTER_BOTH: 2 },
  Scene: class {},
  AUTO: 0,
}));

import GameRoot from "@/game/GameRoot";

describe("GameRoot", () => {
  it("renders container", () => {
    const { container } = render(<GameRoot />);
    expect(container.querySelector("div")).toBeTruthy();
  });
});
