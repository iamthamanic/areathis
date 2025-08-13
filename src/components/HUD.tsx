"use client";
/**
 * HUD: Minimal overlay showing placeholder HP/XP/Level.
 * Location: `src/components/HUD.tsx`.
 */
import { memo } from "react";
import { useActivePlayer } from "@/hooks/useActivePlayer";
import { calculateXPForLevel, getCurrentLevel } from "@/lib/level";

function HUDImpl() {
  const { player, loading } = useActivePlayer();
  const xp = player?.xp ?? 0;
  const level = getCurrentLevel(xp);
  const nextLevelXp = calculateXPForLevel(level + 1);
  const toNext = Math.max(0, nextLevelXp - xp);
  return (
    <div className="pointer-events-none absolute top-2 left-2 flex gap-2 items-center">
      <div className="badge badge-accent">LVL: {loading ? "…" : level}</div>
      <div className="badge badge-secondary">XP to next: {loading ? "…" : toNext}</div>
    </div>
  );
}

export const HUD = memo(HUDImpl);


