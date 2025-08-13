/** Dexie setup for Areathis offline saves */
import Dexie, { Table } from "dexie";
import { type InventoryItem, type Player, type QuestState, type Settings, type SkillState } from "@/schemas/save";

export type SettingsRow = Settings & { id: string };

export class AreathisDB extends Dexie {
  players!: Table<Player, string>;
  skills!: Table<SkillState, string>;
  inventory!: Table<InventoryItem, string>;
  quests!: Table<QuestState, string>;
  settings!: Table<SettingsRow, string>;

  constructor() {
    super("areathis");
    this.version(1).stores({
      players: "id, name, level, updatedAt",
      skills: "key, unlocked",
      inventory: "id, slot, rarity",
      quests: "id, status",
      settings: "&id",
    });
  }
}

export const db = new AreathisDB();


