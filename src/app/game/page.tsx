"use client";
/**
 * GamePage: Hosts the Phaser canvas under route `/game` with 960x540 view.
 * Pixel-perfect scaling, Arcade Physics. BootScene generates placeholder textures.
 */
import dynamic from "next/dynamic";

const GameRoot = dynamic(() => import("@/game/GameRoot"), { ssr: false });
import { HUD } from "@/components/HUD";
import { Shop } from "@/features/inventory/Shop";
import { InventoryList } from "@/features/inventory/InventoryList";
import { useActivePlayer } from "@/hooks/useActivePlayer";
import type { ShopItem } from "@/features/inventory/types";
import { useCallback, useMemo } from "react";
import { useShop } from "@/features/inventory/hooks/useShop";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export default function GamePage() {
  const { player } = useActivePlayer();
  const activePlayerId = player?.id ?? null;
  const { sell } = useShop(activePlayerId);
  const onSell = useCallback(async (id: string, price: number) => { await sell(id, price); }, [sell]);
  const catalog: ShopItem[] = useMemo(() => ([
    { id: "bat", name: "Alu Bat", price: 25, slot: "Weapon", rarity: "Common" },
    { id: "cap", name: "Graffiti Cap", price: 15, slot: "Helm", rarity: "Common" },
    { id: "jacket", name: "Urban Jacket", price: 40, slot: "Armor", rarity: "Rare" },
  ]), []);
  return (
    <div className="min-h-screen p-4 flex items-center justify-center bg-base-300">
      <div className="relative card w-[980px] bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Areathis – Game</h2>
          <ErrorBoundary>
            <div className="relative">
              <HUD />
              <GameRoot />
            </div>
          </ErrorBoundary>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Shop activePlayerId={activePlayerId} catalog={catalog} />
            <InventoryList onSell={onSell} />
          </div>
        </div>
      </div>
    </div>
  );
}


