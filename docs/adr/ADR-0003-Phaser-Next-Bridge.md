# ADR-0003: Phaser × Next Bridge Patterns

We separate runtime asset/anim initialization into `src/game/systems/loader.ts` and mount Phaser via a client-only component (`GameRoot`) with dynamic import (ssr:false). This improves testability and avoids SSR issues.
