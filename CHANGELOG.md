## [0.2.0] - 2025-08-13
### Added
- Shop UI (DaisyUI) mit Dexie-Persistenz (Buy/Sell), Tests (busy/error/no-player/not-enough-gold)
- InventoryList UI, Tests
- Save Export/Import (dexie-export-import) plus Manager-API und Tests
- Audio/Loader helpers und Tests; Service Worker Register + Tests
- Pathfinding Helper (EasyStar.js) + Test
- SkillTree Placeholder (react-d3-tree vorbereitet)

### Fixed
- JSDOM IndexedDB via fake-indexeddb/auto; diverse Test-Warnungen beseitigt
- Phaser Canvas/Scene Mocks für stabile Tests

### Changed
- /game um Shop + Inventory erweitert; HUD integriert
- Test- und Lint-Strenge erhöht; Coverage ~95% nahe

### BREAKING
- Keine


