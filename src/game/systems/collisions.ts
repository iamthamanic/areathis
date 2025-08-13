export function addGroundColliders(
  scene: Phaser.Scene & { physics: Phaser.Physics.Arcade.ArcadePhysics },
  sprite: Phaser.Physics.Arcade.Sprite,
  staticGroup: Phaser.Physics.Arcade.StaticGroup
) {
  scene.physics.add.collider(sprite, staticGroup);
}


