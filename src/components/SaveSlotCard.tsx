"use client";
/**
 * SaveSlotCard: Minimal card to show a save slot and a button to start.
 * Location: `src/components/SaveSlotCard.tsx`.
 */
import { memo, useEffect, useMemo, useState } from "react";
import { db } from "@/features/save/db";
import { saveManager } from "@/features/save/saveManager";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Toast } from "@/components/Toast";

type Props = {
  slotId: string;
};

function SaveSlotCardImpl({ slotId }: Props) {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [existing, setExisting] = useState<{
    id: string;
    name: string;
    level: number;
    updatedAt: string;
  } | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [backupAction, setBackupAction] = useState<'export' | 'import' | null>(null);

  useEffect(() => {
    const id = `slot-${slotId}`;
    db.players
      .get(id)
      .then((p) => {
        if (p) {
          setExisting({ id: p.id, name: p.name, level: p.level, updatedAt: p.updatedAt });
        }
      })
      .catch((e) => setError((e as Error).message));
  }, [slotId]);

  async function handleStart() {
    if (!name) return;
    setSaving(true);
    try {
      const NameSchema = z.string().trim().min(3).max(20);
      const safeName = NameSchema.parse(name);
      const id = `slot-${slotId}`;
      const now = new Date().toISOString();
      await db.players.put({
        id,
        name: safeName,
        level: 1,
        xp: 0,
        classId: "Swordsman",
        stats: { str: 5, agi: 5, int: 1, vit: 5 },
        gold: 0,
        createdAt: now,
        updatedAt: now,
      });
      router.push("/game");
    } catch (e) {
      setError(`Failed to save: ${(e as Error).message}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleExport() {
    setBackupAction('export');
    try {
      await saveManager.createBackupDownload();
      setError(null);
    } catch (e) {
      setError(`Export failed: ${(e as Error).message}`);
    } finally {
      setBackupAction(null);
    }
  }

  async function handleImport(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setBackupAction('import');
    try {
      const isValid: boolean = await saveManager.validateBackupFile(file);
      if (!isValid) {
        throw new Error('Invalid backup file format');
      }

      await saveManager.importSaveData(file);
      setError(null);
      window.location.reload(); // Refresh to show updated data
    } catch (e) {
      setError(`Import failed: ${(e as Error).message}`);
    } finally {
      setBackupAction(null);
      event.target.value = ''; // Reset file input
    }
  }

  const heading = useMemo(() => `Save Slot ${slotId}`, [slotId]);

  return (
    <div className="card bg-base-200 shadow relative">
      {error && (
        <div className="absolute top-2 right-2">
          <Toast message={error} onClose={() => setError(null)} />
        </div>
      )}
      <div className="card-body gap-3">
        <div className="flex items-center justify-between">
          <h3 className="card-title">{heading}</h3>
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-sm" aria-label="Backup options">
              ⚙️
            </div>
            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow">
              <li>
                <button 
                  onClick={handleExport} 
                  disabled={backupAction === 'export'}
                  className="text-left"
                >
                  {backupAction === 'export' ? 'Exporting...' : '📥 Export Backup'}
                </button>
              </li>
              <li>
                <label className="cursor-pointer text-left">
                  📤 Import Backup
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImport}
                    className="hidden"
                    disabled={backupAction === 'import'}
                  />
                </label>
              </li>
            </ul>
          </div>
        </div>
        {existing && !showCreate ? (
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{existing.name}</div>
              <div className="text-sm opacity-70">Lv {existing.level}</div>
            </div>
            <div className="card-actions">
              <button className="btn btn-primary" onClick={() => router.push("/game")}>Continue</button>
              <button className="btn" onClick={() => setShowCreate(true)}>New</button>
            </div>
          </div>
        ) : (
          <>
            <input
              className="input input-bordered w-full"
              placeholder="Player name (3-20 chars)"
              aria-label={`Player name for slot ${slotId}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="card-actions justify-end">
              <button onClick={handleStart} className="btn btn-primary" disabled={!name || saving} aria-label={`Create slot ${slotId}`}>
                {saving ? "Saving..." : "Start Game"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
export const SaveSlotCard = memo(SaveSlotCardImpl);


