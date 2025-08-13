import { describe, it, expect, vi } from "vitest";
import { saveManager } from "@/features/save/saveManager";
import { db } from "@/features/save/db";

describe("saveManager clear error branch", () => {
  it("throws when clearing players fails before import", async () => {
    const spy = vi.spyOn(db.players, "clear").mockRejectedValueOnce(new Error("clear fail"));
    const file = new File(["{}"], "b.json", { type: "application/json" });
    await expect(saveManager.importSaveData(file)).rejects.toThrow(/Import failed: clear fail/);
    spy.mockRestore();
  });
});


