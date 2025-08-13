# Areathis

Solo 2D sidescroller RPG scaffold using Next.js App Router, TypeScript, Tailwind + DaisyUI, Phaser 3, Zod, Dexie, Vitest, ESLint/Prettier, Husky.

## Quickstart

```bash
npm i
npm run dev
# open http://localhost:51751
```

## Scripts

- dev: next dev -p 51751
- build: next build
- start: next start -p 51751
- typecheck: tsc --noEmit
- lint: eslint .
- test: vitest run
- coverage: vitest run --coverage

## Structure

- `src/app` – routes (`/`, `/game`)
- `src/game` – Phaser scenes (`BootScene`, `MainScene`)
- `src/features/save` – Dexie DB
- `src/schemas` – Zod schemas (`env`, `save`)
- `src/components` – UI components (e.g., `SaveSlotCard`)
- `src/hooks` – reusable hooks (e.g., `useActivePlayer`)
- `src/lib` – constants and helpers (`constants.ts`, `level.ts`)
- `src/types` – ambient typings (e.g., `daisyui`)

## License

MIT for code. Add assets under `public/assets` with CC0/CC-BY only.

## Security
- Response security headers set in `next.config.ts` (CSP, X-Frame-Options, X-Content-Type-Options, etc.)
- Input validation via Zod (see `src/schemas/*`)

## API
- `GET /api/health` → `{ ok: true }`

## Service Worker
- Minimal `public/sw.js` is registered by client for future asset caching.

## Features
- Phaser 3 integration (pixelArt, Arcade), 960×540 view
- Dexie offline saves + Export/Import (JSON) (MIT dexie-export-import)
- Zod Schemas (env/save)
- DaisyUI + Tailwind
- Shop UI (DaisyUI) mit Dexie-Persistenz (Buy/Sell)
- Inventory UI mit Sell, Gold‑Update
- Pathfinding Helper (EasyStar.js)
- Service Worker Registration, Audio/Loader helpers

Siehe `CHANGELOG.md` für Release‑Notes.

## Open-Source Credits (Green)
- dexie-export-import (MIT) – https://www.npmjs.com/package/dexie-export-import – LICENSE: https://github.com/dexie/Dexie.js/blob/master/LICENSE
- yandeu Platformer Example (MIT) – https://github.com/yandeu/phaser3-typescript-platformer-example – LICENSE im Repo
- phaserjs/template-nextjs (MIT) – https://github.com/phaserjs/template-nextjs – LICENSE im Repo
- ourcade/phaser3-item-shop (MIT) – https://github.com/ourcade/phaser3-item-shop – LICENSE im Repo
- Kenney Assets (CC0) – https://kenney.nl/assets – CC0: https://kenney.nl/support
- VCSL (CC0) – https://github.com/sgossner/VCSL – CC0: https://versilian-studios.com/vcsl/
