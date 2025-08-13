import { describe, it, expect } from "vitest";
import { PlayerSchema } from "@/schemas/save";

describe("save schema", () => {
  it("valid player", () => {
    const player = {
      id: "slot1",
      name: "Hero",
      level: 1,
      xp: 0,
      classId: "Swordsman",
      stats: { str: 5, agi: 5, int: 1, vit: 5 },
      gold: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const parsed = PlayerSchema.parse(player);
    expect(parsed.name).toBe("Hero");
  });
});


