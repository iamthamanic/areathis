/**
 * SaveManager: Centralized save data operations with backup functionality.
 * Uses dexie-export-import for JSON export/import of complete save data.
 */
import { exportDB, importDB } from 'dexie-export-import';
import { db } from './db';
import { z } from 'zod';

const BackupSchema = z.object({
  exportedAt: z.string(),
  version: z.number(),
  playerCount: z.number(),
  skillCount: z.number(),
  inventoryCount: z.number(),
  questCount: z.number(),
});

export type BackupInfo = z.infer<typeof BackupSchema>;

export class SaveManager {
  /**
   * Export complete save data to JSON blob.
   * Returns backup info and downloadable blob.
   */
  async exportSaveData(): Promise<{ info: BackupInfo; blob: Blob }> {
    try {
      const blob = await exportDB(db, { prettyJson: true });
      
      const [playerCount, skillCount, inventoryCount, questCount] = await Promise.all([
        db.players.count(),
        db.skills.count(),
        db.inventory.count(),
        db.quests.count(),
      ]);

      const info = BackupSchema.parse({
        exportedAt: new Date().toISOString(),
        version: 1,
        playerCount,
        skillCount,
        inventoryCount,
        questCount,
      });

      return { info, blob };
    } catch (error) {
      throw new Error(`Export failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Import save data from JSON blob.
   * Clears existing data and replaces with imported data.
   */
  async importSaveData(file: File): Promise<BackupInfo> {
    try {
      // Clear existing data sequentially to avoid transaction complexity
      await db.players.clear();
      await db.skills.clear();
      await db.inventory.clear();
      await db.quests.clear();
      await db.settings.clear();

      // Import new data
      await importDB(file);

      // Validate import
      const [playerCount, skillCount, inventoryCount, questCount] = await Promise.all([
        db.players.count(),
        db.skills.count(),
        db.inventory.count(),
        db.quests.count(),
      ]);

      return BackupSchema.parse({
        exportedAt: new Date().toISOString(),
        version: 1,
        playerCount,
        skillCount,
        inventoryCount,
        questCount,
      });
    } catch (error) {
      throw new Error(`Import failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Create downloadable backup file.
   */
  async createBackupDownload(): Promise<void> {
    const { info, blob } = await this.exportSaveData();
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `areathis-backup-${new Date().toISOString().split('T')[0]}.json`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  }

  /**
   * Validate backup file format before import.
   */
  async validateBackupFile(file: File): Promise<boolean> {
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      // Basic validation - check if it looks like a Dexie export
      return !!(data.data && data.databaseName && data.databaseVersion);
    } catch {
      return false;
    }
  }
}

export const saveManager = new SaveManager();