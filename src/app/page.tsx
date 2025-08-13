"use client";
import { SaveSlotCard } from "@/components/SaveSlotCard";
import { AudioTest } from "@/components/AudioTest";
export default function Home() {
  return (
    <main className="min-h-screen p-8 flex items-center justify-center">
      <div className="w-full max-w-xl flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Areathis</h1>
        <p className="opacity-70">Create a save slot and start the game.</p>
        <div className="grid gap-4 grid-cols-1">
          <div className="w-full">
            <div className="mb-2 text-sm">Slot 1</div>
            <SaveSlotCard slotId="1" />
          </div>
          <div>
            {/* Slot 2 */}
            <div className="mb-2 text-sm">Slot 2</div>
            <SaveSlotCard slotId="2" />
          </div>
          <div>
            {/* Slot 3 */}
            <div className="mb-2 text-sm">Slot 3</div>
            <SaveSlotCard slotId="3" />
          </div>
        </div>
        <div className="mt-4">
          <a href="/game" className="btn btn-primary">Start Game</a>
        </div>
        <AudioTest />
      </div>
    </main>
  );
}
