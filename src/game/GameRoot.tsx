"use client";
/**
 * GameRoot mounts Phaser.Game with BootScene and MainScene.
 * Ensures pixel-art rendering and fixed size 960x540.
 */
import { useEffect, useRef } from "react";
import * as Phaser from "phaser";
import { BootScene } from "@/game/scenes/BootScene";
import { MainScene } from "@/game/scenes/MainScene";
import { GAME_VIEW, PHYSICS } from "@/lib/constants";

export default function GameRoot() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: GAME_VIEW.width,
      height: GAME_VIEW.height,
      parent: containerRef.current,
      backgroundColor: "#222831",
      pixelArt: true,
      physics: {
        default: "arcade",
        arcade: {
          gravity: { x: 0, y: PHYSICS.gravityY },
          debug: false,
        },
      },
      scene: [BootScene, MainScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
    };

    gameRef.current = new Phaser.Game(config);
    return () => {
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
  }, []);

  return <div ref={containerRef} className="w-full overflow-hidden" />;
}


