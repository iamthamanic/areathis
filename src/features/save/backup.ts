/**
 * Dexie JSON Export/Import (MIT: dexie-export-import)
 * Green-only integration wrapper for quick backups.
 */
import 'dexie-export-import';
import { db } from '@/features/save/db';

export async function exportSave(): Promise<Blob> {
  // method injected by dexie-export-import
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (db as any).export({ prettyJson: true }) as Blob;
}

export async function importSave(blob: Blob, overwrite = false): Promise<void> {
  // method injected by dexie-export-import
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await (db as any).import(blob, { clearTablesBeforeImport: overwrite });
}


