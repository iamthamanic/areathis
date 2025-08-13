/**
 * BootScene: generates placeholder textures and simple animations at runtime.
 * - 32x32 hero with 2 frames
 * - 32x32 tile
 * - simple parallax background layers
 */
import * as Phaser from "phaser";

export class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  preload() {
    // Echte CC0-Assets laden, falls vorhanden (Kenney/VCSL). Platzhalter bleiben parallel aktiv.
    this.load.image('tile32', '/assets/tiles/city_tile_32.png');
    this.load.image('city_bg', '/assets/bg/city_parallax_0.png');
    this.load.audio('ui_click', '/assets/audio/ui_click.wav');
    this.load.audio('jump', '/assets/audio/jump.wav');
    this.load.audio('hit', '/assets/audio/hit.wav');
  }

  create() {
    // 32x32 tile
    const tile = this.textures.createCanvas("tile32", 32, 32) as Phaser.Textures.CanvasTexture;
    const ctx = tile.getContext();
    ctx.fillStyle = "#2f3340";
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = "#3c4150";
    ctx.fillRect(0, 0, 32, 16);
    tile.refresh();

    // Hero 2 frames as separate textures to avoid spritesheet framing
    const heroA = this.textures.createCanvas("hero32_a", 32, 32) as Phaser.Textures.CanvasTexture;
    const h1 = heroA.getContext();
    h1.fillStyle = "#ff3d71";
    h1.fillRect(8, 8, 16, 16);
    h1.fillStyle = "#1a1d29";
    h1.fillRect(14, 12, 4, 4);
    heroA.refresh();

    const heroB = this.textures.createCanvas("hero32_b", 32, 32) as Phaser.Textures.CanvasTexture;
    const h2 = heroB.getContext();
    h2.fillStyle = "#ff3d71";
    h2.fillRect(8, 8, 16, 16);
    h2.fillStyle = "#1a1d29";
    h2.fillRect(12, 12, 4, 4);
    heroB.refresh();

    this.anims.create({ key: "hero-idle", frames: [ { key: "hero32_a" }, { key: "hero32_b" } ], frameRate: 4, repeat: -1 });

    // Parallax backgrounds
    const bg1 = this.textures.createCanvas("bg1", 960, 540) as Phaser.Textures.CanvasTexture;
    const b1 = bg1.getContext();
    b1.fillStyle = "#0f1220";
    b1.fillRect(0, 0, 960, 540);
    b1.fillStyle = "#1b1f33";
    for (let i = 0; i < 50; i++) {
      b1.fillRect(i * 20, 480 - (i % 3) * 20, 40, 4);
    }
    bg1.refresh();

    const bg2 = this.textures.createCanvas("bg2", 960, 540) as Phaser.Textures.CanvasTexture;
    const b2 = bg2.getContext();
    b2.fillStyle = "#13172a";
    for (let i = 0; i < 40; i++) {
      b2.fillRect(10 + i * 24, 440 - (i % 4) * 24, 32, 6);
    }
    bg2.refresh();

    this.scene.start("MainScene");
  }
}


