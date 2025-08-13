import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { SaveSlotCard } from "@/components/SaveSlotCard";
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

vi.mock("@/features/save/saveManager", () => ({
  saveManager: {
    createBackupDownload: vi.fn().mockResolvedValue(undefined),
    validateBackupFile: vi.fn().mockResolvedValue(true),
    importSaveData: vi.fn().mockResolvedValue({ version: 1, exportedAt: new Date().toISOString(), playerCount: 1, skillCount: 1, inventoryCount: 1, questCount: 1 }),
  },
}));

vi.mock("@/features/save/db", () => ({ db: { players: { get: vi.fn().mockResolvedValue(null), put: vi.fn() } } }));

describe("SaveSlotCard backup actions", () => {
  it("triggers export via menu", async () => {
    render(<SaveSlotCard slotId="1" />);
    const gear = screen.getByRole("button", { name: /backup options/i });
    fireEvent.click(gear);
    const exportBtn = await screen.findByText(/Export Backup/i);
    fireEvent.click(exportBtn);
    const { saveManager } = await import("@/features/save/saveManager");
    await waitFor(() => expect(saveManager.createBackupDownload).toHaveBeenCalled());
  });

  it("handles invalid import file error", async () => {
    const { saveManager } = await import("@/features/save/saveManager");
    (saveManager.validateBackupFile as unknown as ReturnType<typeof vi.fn>).mockResolvedValueOnce(false);
    render(<SaveSlotCard slotId="2" />);
    const gear = screen.getByRole("button", { name: /backup options/i });
    fireEvent.click(gear);
    const importLabel = await screen.findByText(/Import Backup/i);
    const input = importLabel.parentElement!.querySelector("input")!;
    const file = new File([JSON.stringify({})], "bad.json", { type: "application/json" });
    fireEvent.change(input, { target: { files: [file] } });
    await screen.findByText(/Invalid backup file format/i);
  });
});


