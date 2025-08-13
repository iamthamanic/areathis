"use client";
/**
 * useActivePlayer: Fetches the most recently updated player from Dexie.
 * Returns loading/error states and validated Player.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { db } from "@/features/save/db";
import { CircuitBreaker } from "@/lib/circuitBreaker";
import { PlayerSchema, type Player } from "@/schemas/save";

export function useActivePlayer() {
  const [player, setPlayer] = useState<Player | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLatest = useCallback(async () => {
    try {
      const breaker = new CircuitBreaker(2, 1000);
      const latest = await breaker.exec(() => db.players.orderBy("updatedAt").last());
      const parsed = latest ? PlayerSchema.parse(latest) : null;
      setPlayer(parsed);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLatest();
  }, [fetchLatest]);

  const value = useMemo(() => ({ player, loading, error } as const), [player, loading, error]);
  return value;
}


