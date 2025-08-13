/**
 * SaveManager tests: Export/Import functionality with dexie-export-import
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SaveManager, saveManager } from '@/features/save/saveManager';
import type Dexie from 'dexie';
import { db } from '@/features/save/db';

// Mock dexie-export-import
vi.mock('dexie-export-import', () => ({
  exportDB: vi.fn(),
  importDB: vi.fn(),
}));

// Mock DOM APIs
Object.defineProperty(global, 'URL', {
  value: {
    createObjectURL: vi.fn(() => 'mock-url'),
    revokeObjectURL: vi.fn(),
  },
});

Object.defineProperty(document, 'createElement', {
  value: vi.fn(() => ({
    href: '',
    download: '',
    click: vi.fn(),
    remove: vi.fn(),
  })),
});

Object.defineProperty(document.body, 'appendChild', {
  value: vi.fn(),
});

Object.defineProperty(document.body, 'removeChild', {
  value: vi.fn(),
});

describe('SaveManager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('exportSaveData', () => {
    it('should export save data with correct info', async () => {
      const mockBlob = new Blob(['mock data'], { type: 'application/json' });
      
      // Mock database counts
      vi.spyOn(db.players, 'count').mockResolvedValue(2);
      vi.spyOn(db.skills, 'count').mockResolvedValue(5);
      vi.spyOn(db.inventory, 'count').mockResolvedValue(10);
      vi.spyOn(db.quests, 'count').mockResolvedValue(3);
      
      // Mock exportDB
      const { exportDB } = await import('dexie-export-import');
      vi.mocked(exportDB).mockResolvedValue(mockBlob);

      const result = await saveManager.exportSaveData();

      expect(result.blob).toBe(mockBlob);
      expect(result.info).toMatchObject({
        version: 1,
        playerCount: 2,
        skillCount: 5,
        inventoryCount: 10,
        questCount: 3,
      });
      expect(result.info.exportedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    });

    it('should handle export errors', async () => {
      vi.spyOn(db.players, 'count').mockRejectedValue(new Error('DB Error'));

      await expect(saveManager.exportSaveData()).rejects.toThrow('Export failed: DB Error');
    });
  });

  describe('importSaveData', () => {
    it('should clear existing data and import new data', async () => {
      const mockFile = new File(['mock data'], 'backup.json', { type: 'application/json' });
      
      // Mock counts after import
      vi.spyOn(db.players, 'count').mockResolvedValue(1);
      vi.spyOn(db.skills, 'count').mockResolvedValue(3);
      vi.spyOn(db.inventory, 'count').mockResolvedValue(5);
      vi.spyOn(db.quests, 'count').mockResolvedValue(2);
      
      // Mock importDB
      const { importDB } = await import('dexie-export-import');
      vi.mocked(importDB).mockResolvedValue({} as unknown as Dexie);
      
      // Mock clear methods
      vi.spyOn(db.players, 'clear').mockResolvedValue();
      vi.spyOn(db.skills, 'clear').mockResolvedValue();
      vi.spyOn(db.inventory, 'clear').mockResolvedValue();
      vi.spyOn(db.quests, 'clear').mockResolvedValue();
      vi.spyOn(db.settings, 'clear').mockResolvedValue();

      const result = await saveManager.importSaveData(mockFile);

      expect(db.players.clear).toHaveBeenCalled();
      expect(importDB).toHaveBeenCalledWith(mockFile);
      expect(result).toMatchObject({
        version: 1,
        playerCount: 1,
        skillCount: 3,
        inventoryCount: 5,
        questCount: 2,
      });
    });

    it('should handle import errors', async () => {
      const mockFile = new File(['invalid data'], 'backup.json', { type: 'application/json' });
      
      const { importDB } = await import('dexie-export-import');
      vi.mocked(importDB).mockRejectedValue(new Error('Import Error'));
      
      // Mock clear methods to succeed
      vi.spyOn(db.players, 'clear').mockResolvedValue();
      vi.spyOn(db.skills, 'clear').mockResolvedValue();
      vi.spyOn(db.inventory, 'clear').mockResolvedValue();
      vi.spyOn(db.quests, 'clear').mockResolvedValue();
      vi.spyOn(db.settings, 'clear').mockResolvedValue();

      await expect(saveManager.importSaveData(mockFile)).rejects.toThrow('Import failed: Import Error');
    });
  });

  describe('validateBackupFile', () => {
    it('should validate correct backup format', async () => {
      const validData = {
        data: { players: [] },
        databaseName: 'areathis',
        databaseVersion: 1,
      };
      
      const mockFile = new File([JSON.stringify(validData)], 'backup.json', { type: 'application/json' });
      Object.defineProperty(mockFile, 'text', {
        value: vi.fn().mockResolvedValue(JSON.stringify(validData)),
      });

      const result = await saveManager.validateBackupFile(mockFile);

      expect(result).toBe(true);
    });

    it('should reject invalid backup format', async () => {
      const invalidData = { invalid: true };
      
      const mockFile = new File([JSON.stringify(invalidData)], 'backup.json', { type: 'application/json' });
      Object.defineProperty(mockFile, 'text', {
        value: vi.fn().mockResolvedValue(JSON.stringify(invalidData)),
      });

      const result = await saveManager.validateBackupFile(mockFile);

      expect(result).toBe(false);
    });

    it('should handle malformed JSON', async () => {
      const mockFile = new File(['invalid json'], 'backup.json', { type: 'application/json' });
      Object.defineProperty(mockFile, 'text', {
        value: vi.fn().mockResolvedValue('invalid json'),
      });

      const result = await saveManager.validateBackupFile(mockFile);

      expect(result).toBe(false);
    });
  });

  describe('createBackupDownload', () => {
    it('should create downloadable backup file', async () => {
      const mockBlob = new Blob(['mock data'], { type: 'application/json' });
      const mockLink = {
        href: '',
        download: '',
        click: vi.fn(),
      };
      
      vi.spyOn(db.players, 'count').mockResolvedValue(1);
      vi.spyOn(db.skills, 'count').mockResolvedValue(1);
      vi.spyOn(db.inventory, 'count').mockResolvedValue(1);
      vi.spyOn(db.quests, 'count').mockResolvedValue(1);
      
      const { exportDB } = await import('dexie-export-import');
      vi.mocked(exportDB).mockResolvedValue(mockBlob);
      
      vi.mocked(document.createElement).mockReturnValue(mockLink as unknown as HTMLAnchorElement);
      vi.spyOn(Date.prototype, 'toISOString').mockReturnValue('2024-01-01T12:00:00.000Z');

      await saveManager.createBackupDownload();

      expect(mockLink.href).toBe('mock-url');
      expect(mockLink.download).toBe('areathis-backup-2024-01-01.json');
      expect(mockLink.click).toHaveBeenCalled();
      expect(global.URL.createObjectURL).toHaveBeenCalledWith(mockBlob);
      expect(global.URL.revokeObjectURL).toHaveBeenCalledWith('mock-url');
    });
  });
});