import { describe, it, expect, vi, beforeEach } from "vitest";
vi.mock("phaser", () => ({
  __esModule: true,
  default: {},
  Scene: class {},
  Physics: { Arcade: { Body: class {} } },
  Scale: { FIT: 1, CENTER_BOTH: 2 },
}));
let MainScene: any; // eslint-disable-line @typescript-eslint/no-explicit-any
let imported = false;
import { PHYSICS } from "@/lib/constants";

class MockBody {
  blocked = { down: true };
  setSize() { return this; }
  setOffset() { return this; }
}
class MockSprite {
  body = new MockBody();
  setBounce = vi.fn(() => this);
  setCollideWorldBounds = vi.fn(() => this);
  setVelocityX = vi.fn(() => this);
  setVelocityY = vi.fn(() => this);
  setFlipX = vi.fn(() => this);
  play = vi.fn(() => this);
}

async function setupScene(overrides?: Partial<Record<string, unknown>>) {
  if (!imported) {
    MainScene = (await import("@/game/scenes/MainScene")).MainScene;
    imported = true;
  }
  const scene = new MainScene();
  // Partial mocks
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (scene as any).add = { image: () => ({ setOrigin: () => ({ setScrollFactor: () => {} }) }) };
  const sprite = new MockSprite();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (scene as any).physics = {
    add: {
      staticGroup: () => ({ create: () => {} }),
      sprite: () => sprite,
      collider: () => {},
    },
  };
  const cursors = { left: { isDown: false }, right: { isDown: false }, up: { isDown: false } };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (scene as any).input = { keyboard: { createCursorKeys: () => cursors } };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (scene as any).cameras = { main: { setBounds: () => {}, startFollow: () => {} } };
  if (overrides) Object.assign(cursors, overrides);
  scene.create();
  return { scene, sprite, cursors };
}

describe("MainScene movement", () => {
  let base: { scene: any; sprite: any; cursors: any }; // eslint-disable-line @typescript-eslint/no-explicit-any
  beforeEach(async () => {
    base = await setupScene();
  });

  it("moves left when left isDown", () => {
    base.cursors.left.isDown = true;
    base.scene.update();
    expect(base.sprite.setVelocityX).toHaveBeenCalledWith(-PHYSICS.walkSpeed);
    expect(base.sprite.setFlipX).toHaveBeenCalledWith(true);
  });

  it("moves right when right isDown", () => {
    base.cursors.right.isDown = true;
    base.scene.update();
    expect(base.sprite.setVelocityX).toHaveBeenCalledWith(PHYSICS.walkSpeed);
    expect(base.sprite.setFlipX).toHaveBeenCalledWith(false);
  });

  it("stops when no horizontal input", () => {
    base.scene.update();
    expect(base.sprite.setVelocityX).toHaveBeenCalledWith(0);
  });

  it("jumps only when on ground and up isDown", () => {
    // Not on ground
    base.sprite.body.blocked.down = false;
    base.cursors.up.isDown = true;
    base.scene.update();
    expect(base.sprite.setVelocityY).not.toHaveBeenCalled();

    // On ground
    base.sprite.body.blocked.down = true;
    base.scene.update();
    expect(base.sprite.setVelocityY).toHaveBeenCalledWith(PHYSICS.jumpImpulse);
  });
});
