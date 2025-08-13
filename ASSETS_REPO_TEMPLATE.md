# Areathis CC0 Assets Repository Template

This template provides the structure for the `areathis-cc0-assets` repository.

## Directory Structure

```
areathis-cc0-assets/
├── README.md
├── LICENSE
├── assets/
│   ├── tiles/
│   │   └── city_tile_32.png
│   └── bg/
│       └── city_parallax_0.png
└── docs/
    └── ATTRIBUTION.md
```

## Files to Create

### README.md
```markdown
# Areathis CC0 Assets

CC0 licensed assets for the Areathis game project.

## Source
All assets sourced from [Kenney.nl](https://kenney.nl/assets)

## License
CC0 - Public Domain
https://kenney.nl/support

## Usage
These assets are used in the Areathis game project under the CC0 license.

## Assets Included

### Tiles
- `city_tile_32.png` - 32x32 pixel city tileset

### Backgrounds  
- `city_parallax_0.png` - City parallax background layer

## Attribution
While not required by CC0, we acknowledge Kenney (https://kenney.nl) as the original creator of these assets.
```

### LICENSE
```
CC0 1.0 Universal (CC0 1.0) 
Public Domain Dedication

This is a human-readable summary of the Legal Code.

No Copyright

The person who associated a work with this deed has dedicated the work to 
the public domain by waiving all of his or her rights to the work worldwide 
under copyright law, including all related and neighboring rights, to the 
extent allowed by law.

You can copy, modify, distribute and perform the work, even for commercial 
purposes, all without asking permission.

In no way are the patent or trademark rights of any person affected by CC0, 
nor are the rights that other persons may have in the work or in how the 
work is used, unless those rights are explicitly waived or not applicable.

Unless expressly stated otherwise, the person who associated a work with 
this deed makes no warranties about the work, and disclaims liability for 
all uses of the work, to the fullest extent permitted by applicable law.

When using or citing the work, you should not imply endorsement by the 
author or the affirmer.
```

### docs/ATTRIBUTION.md
```markdown
# Asset Attribution

## Kenney Assets

All assets in this repository are sourced from Kenney.nl

- **Source:** https://kenney.nl/assets
- **License:** CC0 (Public Domain)
- **Creator:** Kenney Vleugels
- **Website:** https://kenney.nl

### Specific Assets

#### Tiles
- `city_tile_32.png` - From "City Pack" or similar tileset

#### Backgrounds
- `city_parallax_0.png` - From "Background Elements" pack

## License Information

These assets are released under CC0, which means:
- ✅ Commercial use allowed
- ✅ Modification allowed  
- ✅ Distribution allowed
- ✅ Private use allowed
- ❌ No attribution required (but appreciated)
- ❌ No warranty provided

For more information about CC0: https://creativecommons.org/publicdomain/zero/1.0/
```

## Setup Commands

```bash
# Create repository structure
mkdir -p areathis-cc0-assets/assets/{tiles,bg}
mkdir -p areathis-cc0-assets/docs

cd areathis-cc0-assets

# Create files (copy content from above)
# Add assets from Kenney.nl
# Initialize git
git init
git add .
git commit -m "Initial commit: Add CC0 Kenney assets"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/areathis-cc0-assets.git
git push -u origin main
```