import { describe, it, expect, vi } from "vitest";
import { saveManager } from "@/features/save/saveManager";

vi.mock("dexie-export-import", () => ({
  exportDB: vi.fn().mockRejectedValue(new Error("exp fail")),
  importDB: vi.fn().mockRejectedValue(new Error("imp fail")),
}));

describe("saveManager error branches", () => {
  it("exportSaveData throws wrapped error", async () => {
    await expect(saveManager.exportSaveData()).rejects.toThrow(/Export failed: exp fail/);
  });
  it("importSaveData throws wrapped error", async () => {
    const file = new File(["{}"], "b.json", { type: "application/json" });
    await expect(saveManager.importSaveData(file)).rejects.toThrow(/Import failed: imp fail/);
  });
});


