/**
 * Leveling helpers: progressive XP curve and resolvers.
 * These helpers are pure and side-effect free for easy testing.
 */
export function calculateXPForLevel(level: number): number {
  if (level <= 1) return 0;
  // light progressive curve; tweak as needed
  return Math.floor(50 * level + Math.pow(level, 2) * 10);
}

export function getCurrentLevel(totalXp: number, maxLevel = 50): number {
  let lvl = 1;
  for (let i = 2; i <= maxLevel; i++) {
    if (totalXp >= calculateXPForLevel(i)) lvl = i;
    else break;
  }
  return lvl;
}

export function xpToNextLevel(totalXp: number, maxLevel = 50): number {
  const current = getCurrentLevel(totalXp, maxLevel);
  if (current >= maxLevel) return 0;
  return Math.max(0, calculateXPForLevel(current + 1) - totalXp);
}


