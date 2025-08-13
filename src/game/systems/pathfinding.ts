/**
 * A* pathfinding via EasyStar.js
 * - Wraps EasyStar with a typed helper suitable for unit testing.
 */
// easystarjs exposes constructor under `.js`; dynamic import keeps ESM style
// eslint-disable-next-line @typescript-eslint/consistent-type-imports
import type { default as EasyStarNamespace } from 'easystarjs';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - package has no types; runtime provides `.js`
import EasyStarNS from 'easystarjs';
const EasyStar = EasyStarNS as unknown as { js: new () => { setGrid(g: number[][]): void; setAcceptableTiles(a: number[]): void; findPath(sx: number, sy: number, ex: number, ey: number, cb: (path: Array<{x:number;y:number}>|null)=>void): void; calculate(): void } };

export type GridConfig = {
  grid: number[][]; // 2D map of tile IDs
  acceptable: number[]; // walkable tile IDs
};

export async function findPath(
  cfg: GridConfig,
  start: { x: number; y: number },
  end: { x: number; y: number }
): Promise<{ x: number; y: number }[] | null> {
  const easystar = new EasyStar.js();
  easystar.setGrid(cfg.grid);
  easystar.setAcceptableTiles(cfg.acceptable);

  return new Promise((resolve) => {
    easystar.findPath(start.x, start.y, end.x, end.y, (path: Array<{ x: number; y: number }> | null) => {
      resolve(path ? path.map((p: { x: number; y: number }) => ({ x: p.x, y: p.y })) : null);
    });
    easystar.calculate();
  });
}


