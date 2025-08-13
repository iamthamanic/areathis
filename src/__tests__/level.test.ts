import { describe, it, expect } from "vitest";
import { calculateXPForLevel, getCurrentLevel, xpToNextLevel } from "@/lib/level";

describe("level helpers", () => {
  it("xp curve increases with level", () => {
    expect(calculateXPForLevel(2)).toBeLessThan(calculateXPForLevel(3));
  });
  it("resolves current level from total XP", () => {
    const xp = calculateXPForLevel(5);
    expect(getCurrentLevel(xp)).toBeGreaterThanOrEqual(5);
  });
  it("edge cases: level 1 and max level progression", () => {
    expect(getCurrentLevel(0)).toBe(1);
    const max = 50;
    const capXp = calculateXPForLevel(max + 5);
    expect(getCurrentLevel(capXp, max)).toBeLessThanOrEqual(max);
  });
  it("xp to next level non-negative", () => {
    expect(xpToNextLevel(-100)).toBeGreaterThanOrEqual(0);
  });
});


