export function playSfx(scene: Phaser.Scene, key: string) {
  scene.sound.play(key, { volume: 0.5 });
}


