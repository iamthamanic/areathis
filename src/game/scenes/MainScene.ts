/**
 * MainScene: Builds a small platform with collision, player movement and jump.
 * Gravity 1200, jump impulse -520, walk speed 220.
 */
import * as Phaser from "phaser";
import { GAME_VIEW, PHYSICS } from "@/lib/constants";
import { applyMovement, type MoveState } from "@/game/systems/movement";
import { addGroundColliders } from "@/game/systems/collisions";

export class MainScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super("MainScene");
  }

  create() {
    // Background layers
    this.add.image(0, 0, "bg1").setOrigin(0).setScrollFactor(0.2);
    this.add.image(0, 0, "bg2").setOrigin(0).setScrollFactor(0.4);

    // Ground tilemap from runtime tile texture
    const ground = this.physics.add.staticGroup();
    const tileWidth = 32;
    const tilesAcross = Math.ceil(GAME_VIEW.width / tileWidth);
    for (let i = 0; i < tilesAcross; i++) {
      ground.create(i * tileWidth + tileWidth / 2, 520, "tile32");
    }

    // A simple elevated platform
    for (let i = 10; i < 20; i++) {
      ground.create(i * tileWidth + tileWidth / 2, 400, "tile32");
    }

    // Player
    this.player = this.physics.add.sprite(100, 300, "hero32_a");
    this.player.setBounce(0);
    this.player.setCollideWorldBounds(true);
    (this.player.body as Phaser.Physics.Arcade.Body).setSize(16, 16).setOffset(8, 8);
    this.player.play("hero-idle");

    addGroundColliders(this as unknown as Phaser.Scene & { physics: Phaser.Physics.Arcade.ArcadePhysics }, this.player, ground);

    // Input
    this.cursors = this.input?.keyboard?.createCursorKeys() ?? ({} as Phaser.Types.Input.Keyboard.CursorKeys);
    this.cameras.main.setBounds(0, 0, GAME_VIEW.width, GAME_VIEW.height);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
  }

  update() {
    const onGround = (this.player.body as Phaser.Physics.Arcade.Body).blocked.down;
    const state: MoveState = {
      left: !!this.cursors.left?.isDown,
      right: !!this.cursors.right?.isDown,
      jump: !!this.cursors.up?.isDown,
      onGround,
    };
    applyMovement(this.player, state, PHYSICS.walkSpeed, PHYSICS.jumpImpulse);
  }
}


