"use client";
/**
 * InventoryList
 * - Shows player's inventory from Dexie, supports selling items via prop callback.
 */
import React, { memo, useEffect, useState } from "react";
import { db } from "@/features/save/db";
import type { InventoryItem } from "@/schemas/save";

type Props = {
  onSell?: (id: string, price: number) => void | Promise<void>;
};

function InventoryListImpl({ onSell }: Props) {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const all = await db.inventory.toArray();
        if (mounted) setItems(all);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="card bg-base-200 shadow">
      <div className="card-body">
        <h3 className="card-title">Inventory</h3>
        {loading ? <div className="opacity-70">Loading…</div> : null}
        {!loading && items.length === 0 ? <div className="opacity-70">Empty</div> : null}
        {items.length > 0 && (
          <ul className="menu bg-base-200 rounded-box">
            {items.map((it) => (
              <li key={it.id}>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-medium">{typeof it.meta?.name === 'string' ? it.meta.name : it.slot}</div>
                    <div className="text-xs opacity-70">{it.rarity} · qty {it.qty}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="btn btn-xs"
                      aria-label={`sell-${it.id}`}
                      onClick={() => onSell?.(it.id, typeof it.meta?.buyPrice === 'number' ? it.meta.buyPrice : 0)}
                    >
                      Sell
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export const InventoryList = memo(InventoryListImpl);


