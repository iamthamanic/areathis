import { describe, it, expect, vi } from "vitest";

vi.mock("phaser", () => ({ __esModule: true, default: {}, Scene: class {}, Sound: { BaseSoundManager: class {} } }));

describe("audio and loader systems", () => {
  it("playSfx calls scene.sound.play with volume", async () => {
    const { playSfx } = await import("@/game/systems/audio");
    const scene = { sound: { play: vi.fn() } } as unknown as Phaser.Scene;
    playSfx(scene, "ui_click");
    expect((scene.sound.play as unknown as ReturnType<typeof vi.fn>)).toHaveBeenCalledWith("ui_click", { volume: 0.5 });
  });

  it("initAnims registers hero-idle animation", async () => {
    const { initAnims } = await import("@/game/systems/loader");
    const scene: any = { anims: { exists: vi.fn(() => false), create: vi.fn() } }; // eslint-disable-line @typescript-eslint/no-explicit-any
    initAnims(scene as unknown as Phaser.Scene);
    expect(scene.anims.create).toHaveBeenCalled();
  });
});


