# Credits and Licenses

This document provides comprehensive attribution and license information for all third-party assets and code used in the Areathis project.

## Audio Assets (CC0)

### VCSL - Versilian Community Sample Library
- **Source Repository:** https://github.com/sgossner/VCSL
- **Fork Repository:** https://github.com/iamthamanic/VCSL-for-areathis
- **License:** CC0 (Public Domain)
- **License Reference:** https://versilian-studios.com/vcsl/
- **Files Used:**
  - `ui_click.wav` → `public/assets/audio/ui_click.wav`
  - `jump.wav` → `public/assets/audio/jump.wav` 
  - `hit.wav` → `public/assets/audio/hit.wav`
  - `coin.wav` → `public/assets/audio/coin.wav` (optional)

## Graphics Assets (CC0)

### Kenney Game Assets
- **Source:** https://kenney.nl/assets
- **License:** CC0 (Public Domain)
- **License Reference:** https://kenney.nl/support
- **Creator:** Kenney Vleugels
- **Files Used:**
  - `city_tile_32.png` → `public/assets/tiles/city_tile_32.png` (32×32 City Tile)
  - `city_parallax_0.png` → `public/assets/bg/city_parallax_0.png` (City Parallax Layer)

## Code Dependencies (MIT License)

### Core Libraries
- **dexie-export-import**
  - **Source:** https://www.npmjs.com/package/dexie-export-import
  - **License:** MIT
  - **License File:** https://github.com/dexie/Dexie.js/blob/master/LICENSE

### Reference Repositories (Optional Forks)

#### Game Development Patterns
- **ourcade/phaser3-item-shop**
  - **Source:** https://github.com/ourcade/phaser3-item-shop
  - **License:** MIT (see repository)
  - **Purpose:** Shop/Inventory Flow patterns

- **yandeu/phaser3-typescript-platformer-example**
  - **Source:** https://github.com/yandeu/phaser3-typescript-platformer-example
  - **License:** MIT (see repository)
  - **Purpose:** Movement/Tilemap Collision patterns

- **phaserjs/template-nextjs**
  - **Source:** https://github.com/phaserjs/template-nextjs
  - **License:** MIT (see repository)
  - **Purpose:** Phaser×Next.js Bridge patterns

#### Utility Libraries
- **prettymuchbryce/easystarjs**
  - **Source:** https://github.com/prettymuchbryce/easystarjs
  - **License:** MIT
  - **License File:** https://github.com/prettymuchbryce/easystarjs/blob/master/LICENSE
  - **Purpose:** A* Pathfinding implementation

#### UI Components
- **bkrem/react-d3-tree**
  - **Source:** https://github.com/bkrem/react-d3-tree
  - **License:** MIT (see repository)
  - **Purpose:** Skill Tree UI components

- **reaviz/reagraph** (Alternative)
  - **Source:** https://github.com/reaviz/reagraph
  - **License:** Apache-2.0 (see repository)
  - **Purpose:** Graph visualization components

## License Information

### CC0 (Public Domain)
Assets under CC0 license:
- ✅ Commercial use allowed
- ✅ Modification allowed
- ✅ Distribution allowed
- ✅ Private use allowed
- ❌ No attribution required (but appreciated)
- ❌ No warranty provided

### MIT License
Code under MIT license:
- ✅ Commercial use allowed
- ✅ Modification allowed
- ✅ Distribution allowed
- ✅ Private use allowed
- ⚠️ Attribution required
- ⚠️ License notice must be included

### Apache-2.0 License
Code under Apache-2.0 license:
- ✅ Commercial use allowed
- ✅ Modification allowed
- ✅ Distribution allowed
- ✅ Private use allowed
- ⚠️ Attribution required
- ⚠️ License notice must be included
- ⚠️ Changes must be documented

## Asset Integration Status

### ✅ Already Integrated
- VCSL audio files in `public/assets/audio/`
- Kenney graphics in `public/assets/tiles/` and `public/assets/bg/`
- Loader configuration in `BootScene.preload()`

### 📋 Awaiting Fork Setup
- Repository forks for reference code patterns
- Structured asset repository (areathis-cc0-assets)

## Compliance Notes

1. **Green-Gate Compliance:** All assets sourced through transparent, forkable repositories
2. **License Verification:** All licenses verified at source
3. **Attribution:** Proper attribution maintained for all required licenses
4. **Provenance:** Clear chain of custody for all assets and code

## Contact & Updates

For questions about licensing or to report attribution issues, please open an issue in the project repository.

Last Updated: 2025-08-13