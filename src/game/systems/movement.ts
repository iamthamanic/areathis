export type MoveState = {
  left: boolean;
  right: boolean;
  jump: boolean;
  onGround: boolean;
};

export function applyMovement(
  sprite: Phaser.Physics.Arcade.Sprite,
  state: MoveState,
  speed = 220,
  jumpImpulse = -520
) {
  if (state.left) {
    sprite.setVelocityX(-speed);
    sprite.setFlipX(true);
  } else if (state.right) {
    sprite.setVelocityX(speed);
    sprite.setFlipX(false);
  } else {
    sprite.setVelocityX(0);
  }

  if (state.jump && state.onGround) {
    sprite.setVelocityY(jumpImpulse);
  }
}


