import { describe, it, expect, vi } from "vitest";

// Mock Phaser before importing MainScene
vi.mock("phaser", () => ({
  Scene: class {},
  Physics: { Arcade: { Sprite: class {} } },
  Types: { Input: { Keyboard: { CursorKeys: {} } } },
}));

import { MainScene } from "@/game/scenes/MainScene";

// Minimal mock of Phaser internals used by MainScene
class MockBody {
  blocked = { down: true };
  setSize() { return this; }
  setOffset() { return this; }
}

class MockSprite {
  body = new MockBody();
  setBounce() { return this; }
  setCollideWorldBounds() { return this; }
  setVelocityX() { return this; }
  setVelocityY() { return this; }
  setFlipX() { return this; }
  play() { return this; }
}

const scene = new MainScene();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(scene as any).add = { image: () => ({ setOrigin: () => ({ setScrollFactor: () => {} }) }) };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(scene as any).physics = {
  add: {
    staticGroup: () => ({ create: () => {} }),
    sprite: () => new MockSprite(),
    collider: () => {},
  },
};
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(scene as any).input = { keyboard: { createCursorKeys: () => ({ left: { isDown: false }, right: { isDown: false }, up: { isDown: false } }) } };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(scene as any).cameras = { main: { setBounds: () => {}, startFollow: () => {} } };

describe("MainScene", () => {
  it("creates without throwing and updates", () => {
    scene.create();
    // Exercise update loop once
    scene.update();
    expect(true).toBe(true);
  });
});
