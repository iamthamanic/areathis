import { describe, it, expect, vi } from "vitest";

function runSW(src: string) {
  type Listener = (e: unknown) => void;
  const listeners: Record<string, Listener[]> = {};
  const selfMock: { addEventListener: (t: string, cb: Listener)=>void; skipWaiting: () => void; clients: { claim: () => void } } = {
    addEventListener: (type: string, cb: Listener) => { (listeners[type] ??= []).push(cb); },
    skipWaiting: vi.fn(),
    clients: { claim: vi.fn() },
  } as unknown as { addEventListener: (t: string, cb: Listener)=>void; skipWaiting: () => void; clients: { claim: () => void } };
  // eslint-disable-next-line @typescript-eslint/no-implied-eval
  const fn = new Function("self", src);
  fn(selfMock);
  return { listeners, selfMock };
}

describe("service worker fetch", () => {
  it("hooks fetch event", async () => {
    const { readFileSync } = await import("fs");
    const { fileURLToPath } = await import("url");
    const { dirname, resolve } = await import("path");
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    const swPath = resolve(__dirname, "../../public/sw.js");
    const src = readFileSync(swPath, "utf-8");
    const { listeners } = runSW(src);
    expect(Array.isArray(listeners.fetch)).toBe(true);
  });
});


