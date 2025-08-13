# Repository Fork Setup Guide

This document provides step-by-step instructions for forking and setting up the required repositories for ChatGPT 5 asset integration.

## Immediate Requirements (Assets/SFX)

### 1. VCSL - CC0 Sound Effects

**Repository:** https://github.com/sgossner/VCSL  
**License:** CC0 (https://versilian-studios.com/vcsl/)  

**Action Required:**
1. Fork the repository: `sgossner/VCSL`
2. Clone your fork locally
3. Extract required audio files:
   - `ui_click.wav` → `public/assets/audio/ui_click.wav`
   - `jump.wav` → `public/assets/audio/jump.wav`
   - `hit.wav` → `public/assets/audio/hit.wav`
   - `coin.wav` → `public/assets/audio/coin.wav` (optional)

**Status:** ✅ Audio files already present in `public/assets/audio/`

### 2. Kenney - CC0 Graphics Assets

**Source:** https://kenney.nl/assets (Website, no direct repo)  
**License:** CC0 (https://kenney.nl/support)  

**Action Required:**
1. Create new repository: `areathis-cc0-assets`
2. Download and upload required files:
   - `city_tile_32.png` (32×32 City Tile) → `public/assets/tiles/`
   - `city_parallax_0.png` (City Parallax Layer) → `public/assets/bg/`

**Status:** ✅ Files already present in `public/assets/{tiles,bg}/`

## Optional Repositories (Code Blueprints)

For future PRs and snippet integration:

### 3. Ourcade - Phaser3 Item Shop
**Repository:** https://github.com/ourcade/phaser3-item-shop  
**License:** MIT  
**Purpose:** Shop/Inventory Flow patterns

### 4. Yandeu - Phaser3 TypeScript Platformer
**Repository:** https://github.com/yandeu/phaser3-typescript-platformer-example  
**License:** MIT  
**Purpose:** Movement/Tilemap Collision patterns

### 5. PhaserJS - Next.js Template
**Repository:** https://github.com/phaserjs/template-nextjs  
**License:** MIT  
**Purpose:** Phaser×Next.js Bridge patterns

### 6. EasyStar.js - A* Pathfinding
**Repository:** https://github.com/prettymuchbryce/easystarjs  
**License:** MIT (https://github.com/prettymuchbryce/easystarjs/blob/master/LICENSE)  
**Purpose:** A* Pathfinding implementation

### 7. React D3 Tree - Skill Tree UI
**Repository:** https://github.com/bkrem/react-d3-tree  
**License:** MIT  
**Purpose:** Skill Tree UI components

**Alternative:** https://github.com/reaviz/reagraph (Apache-2.0)

## Fork Instructions

1. **For each required repository:**
   ```bash
   # Navigate to the repository on GitHub
   # Click "Fork" button
   # Clone your fork locally
   git clone https://github.com/YOUR_USERNAME/REPO_NAME
   ```

2. **For the Kenney assets repository:**
   ```bash
   # Create new repository on GitHub: areathis-cc0-assets
   git clone https://github.com/YOUR_USERNAME/areathis-cc0-assets
   cd areathis-cc0-assets
   
   # Create directory structure
   mkdir -p assets/tiles assets/bg
   
   # Download assets from https://kenney.nl/assets
   # Place files in appropriate directories
   # Commit and push
   git add .
   git commit -m "Add CC0 Kenney assets"
   git push origin main
   ```

## Integration Status

The `BootScene.preload()` already loads:
- ✅ `ui_click`, `jump`, `hit` audio files
- ✅ `tile32`, `city_bg` graphics

## Next Steps

1. Provide fork URLs or add collaborator access
2. Assets will be integrated automatically from your forks
3. README/CREDITS will be updated with specific asset names

## Security & Transparency

All assets sourced through your forks ensure:
- ✅ Green-Gate compliance (transparent provenance)
- ✅ License verification
- ✅ Deterministic integration process
- ✅ No direct external downloads to maintain sandbox security