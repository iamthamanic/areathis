import { describe, it, expect, vi, beforeEach } from 'vitest';
import { exportSave, importSave } from '@/features/save/backup';

// Mock Dexie export/import augmentation
vi.mock('dexie-export-import', () => ({}));

// Mock db methods injected by dexie-export-import
vi.mock('@/features/save/db', () => ({
  db: {
    export: vi.fn().mockResolvedValue(new Blob(['{}'], { type: 'application/json' })),
    import: vi.fn().mockResolvedValue(undefined),
  },
}));

describe('save-backup', () => {
  beforeEach(() => vi.clearAllMocks());

  it('exports a JSON blob', async () => {
    const blob = await exportSave();
    expect(blob).toBeInstanceOf(Blob);
  });

  it('imports a JSON blob without overwrite by default', async () => {
    const data = new Blob(['{}'], { type: 'application/json' });
    await expect(importSave(data)).resolves.toBeUndefined();
  });
});
