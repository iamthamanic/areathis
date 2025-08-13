import { describe, it, expect, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useActivePlayer } from "@/hooks/useActivePlayer";

vi.mock("@/features/save/db", () => ({
  db: {
    players: {
      orderBy: vi.fn().mockReturnValue({ last: vi.fn().mockResolvedValue({
        id: "slot-1",
        name: "Hero",
        level: 2,
        xp: 120,
        classId: "Swordsman",
        stats: { str: 5, agi: 5, int: 1, vit: 5 },
        gold: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }) })
    }
  }
}));

describe("useActivePlayer", () => {
  it("returns a validated player", async () => {
    const { result } = renderHook(() => useActivePlayer());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.player?.name).toBe("Hero");
  });
});
