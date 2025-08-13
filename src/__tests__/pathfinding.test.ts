import { describe, it, expect } from "vitest";
import { findPath } from "@/game/systems/pathfinding";

describe("pathfinding", () => {
  it("finds a path in an open grid", async () => {
    const grid = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    const path = await findPath({ grid, acceptable: [0] }, { x: 0, y: 0 }, { x: 2, y: 2 });
    expect(path).not.toBeNull();
    expect(path!.length).toBeGreaterThan(0);
    expect(path![0]).toEqual({ x: 0, y: 0 });
    expect(path![path!.length - 1]).toEqual({ x: 2, y: 2 });
  });
});


