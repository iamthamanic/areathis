/**
 * Inventory and Shop domain types
 * - Defines item and catalog typing used by the Shop UI and hooks
 */
export type ItemRarity = "Common" | "Rare" | "Epic";

export type EquipmentSlot = "Weapon" | "Helm" | "Armor" | "Accessory" | "Boots";

export type ShopItem = {
  id: string;
  name: string;
  price: number; // gold
  slot: EquipmentSlot;
  rarity: ItemRarity;
};

export type PurchaseResult = {
  ok: boolean;
  message?: string;
};


