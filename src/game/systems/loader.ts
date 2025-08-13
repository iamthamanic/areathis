export function initAnims(scene: Phaser.Scene) {
  if (!scene.anims.exists('hero-idle')) {
    scene.anims.create({
      key: 'hero-idle',
      frames: [{ key: 'hero32_a' }, { key: 'hero32_b' }],
      frameRate: 4,
      repeat: -1,
    });
  }
}


