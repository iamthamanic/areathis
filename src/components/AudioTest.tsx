"use client";
/**
 * AudioTest: Kleine CC0-SFX-Play-Buttons zum Verifizieren der Audio-Pfade.
 */
import { useCallback } from "react";

function play(url: string) {
  const a = new Audio(url);
  a.volume = 0.5;
  void a.play();
}

export function AudioTest() {
  const onClick = useCallback(() => play("/assets/audio/ui_click.wav"), []);
  const onJump = useCallback(() => play("/assets/audio/jump.wav"), []);
  const onHit = useCallback(() => play("/assets/audio/hit.wav"), []);

  return (
    <div className="card bg-base-200 shadow">
      <div className="card-body gap-2">
        <h3 className="card-title text-base">Audio Test (CC0 SFX)</h3>
        <div className="flex gap-2">
          <button className="btn btn-sm" onClick={onClick}>UI Click</button>
          <button className="btn btn-sm" onClick={onJump}>Jump</button>
          <button className="btn btn-sm" onClick={onHit}>Hit</button>
        </div>
      </div>
    </div>
  );
}


