/** Save schema for IndexedDB via Dexie */
import { z } from "zod";

export const StatsSchema = z.object({
  str: z.number().int().nonnegative(),
  agi: z.number().int().nonnegative(),
  int: z.number().int().nonnegative(),
  vit: z.number().int().nonnegative(),
});

export const PlayerSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  level: z.number().int().min(1),
  xp: z.number().int().min(0),
  classId: z.string(),
  spec1: z.string().optional(),
  spec2: z.string().optional(),
  stats: StatsSchema,
  gold: z.number().int().min(0),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const SkillStateSchema = z.object({
  key: z.string(),
  rank: z.number().int().min(0),
  unlocked: z.boolean(),
});

export const InventoryItemSchema = z.object({
  id: z.string(),
  slot: z.enum(["Weapon", "Helm", "Armor", "Accessory", "Boots"]),
  rarity: z.enum(["Common", "Rare", "Epic"]),
  qty: z.number().int().min(1),
  meta: z.record(z.string(), z.any()).optional(),
});

export const QuestStateSchema = z.object({
  id: z.string(),
  status: z.enum(["locked", "in_progress", "completed"]),
  progress: z.number().int().min(0),
});

export const SettingsSchema = z.object({
  audio: z.object({ sfx: z.number().min(0).max(1), bgm: z.number().min(0).max(1) }),
  gfx: z.object({ pixelPerfect: z.boolean() }),
  keybinds: z.record(z.string(), z.string()),
});

export type Player = z.infer<typeof PlayerSchema>;
export type Stats = z.infer<typeof StatsSchema>;
export type SkillState = z.infer<typeof SkillStateSchema>;
export type InventoryItem = z.infer<typeof InventoryItemSchema>;
export type QuestState = z.infer<typeof QuestStateSchema>;
export type Settings = z.infer<typeof SettingsSchema>;


