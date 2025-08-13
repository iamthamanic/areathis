/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi } from "vitest";

vi.mock("phaser", () => ({
  __esModule: true,
  default: {},
  Scene: class {},
  Textures: { CanvasTexture: class {} },
}));

// Minimal stubs for Phaser systems used by BootScene
function createStubTexture() {
  const ctx: any = {
    fillStyle: "#000",
    fillRect: vi.fn(),
  };
  return {
    getContext: () => ctx,
    refresh: vi.fn(),
  } as any;
}

describe("BootScene", () => {
  it("generates placeholder textures and starts MainScene", async () => {
    const { BootScene } = await import("@/game/scenes/BootScene");
    const scene = new BootScene();
    // Partial patch of scene systems
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (scene as any).textures = {
      createCanvas: vi.fn().mockImplementation(() => createStubTexture()),
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (scene as any).anims = { create: vi.fn() } as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (scene as any).scene = { start: vi.fn() } as any;

    scene.create();

    // Assert textures were created and anim registered, then MainScene started
    expect(((scene as unknown as { textures: any }).textures).createCanvas).toHaveBeenCalled();
    expect(((scene as unknown as { anims: any }).anims).create).toHaveBeenCalled();
    expect(((scene as unknown as { scene: any }).scene).start).toHaveBeenCalledWith("MainScene");
  });
});
