"use client";
/**
 * useShop
 * - DaisyUI-based item shop logic with Dexie persistence.
 * - Persists player gold and inventory via Dexie tables defined in `features/save/db`.
 */
import { useCallback, useMemo, useState } from "react";
import { db } from "@/features/save/db";
import type { ShopItem, PurchaseResult } from "@/features/inventory/types";
import type { InventoryItem, Player } from "@/schemas/save";

export function useShop(activePlayerId: string | null) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buy = useCallback(async (item: ShopItem): Promise<PurchaseResult> => {
    if (!activePlayerId) return { ok: false, message: "No active player" };
    setBusy(true);
    setError(null);
    try {
      const player = await db.players.get(activePlayerId);
      if (!player) return { ok: false, message: "Player not found" };
      if (player.gold < item.price) return { ok: false, message: "Not enough gold" };

      const updated: Player = { ...player, gold: player.gold - item.price, updatedAt: new Date().toISOString() };
      await db.transaction("rw", db.players, db.inventory, async () => {
        await db.players.put(updated);
        const inv: InventoryItem = {
          id: `${item.id}-${Date.now()}`,
          slot: item.slot,
          rarity: item.rarity,
          qty: 1,
          meta: { name: item.name, buyPrice: item.price },
        };
        await db.inventory.add(inv);
      });
      return { ok: true };
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      setError(msg);
      return { ok: false, message: msg };
    } finally {
      setBusy(false);
    }
  }, [activePlayerId]);

  const sell = useCallback(async (inventoryId: string, price: number): Promise<PurchaseResult> => {
    if (!activePlayerId) return { ok: false, message: "No active player" };
    setBusy(true);
    setError(null);
    try {
      const player = await db.players.get(activePlayerId);
      if (!player) return { ok: false, message: "Player not found" };
      const exists = await db.inventory.get(inventoryId);
      if (!exists) return { ok: false, message: "Item not found" };

      await db.transaction("rw", db.players, db.inventory, async () => {
        await db.inventory.delete(inventoryId);
        const updated: Player = { ...player, gold: player.gold + price, updatedAt: new Date().toISOString() };
        await db.players.put(updated);
      });
      return { ok: true };
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      setError(msg);
      return { ok: false, message: msg };
    } finally {
      setBusy(false);
    }
  }, [activePlayerId]);

  const state = useMemo(() => ({ busy, error }), [busy, error]);
  return { buy, sell, state } as const;
}


