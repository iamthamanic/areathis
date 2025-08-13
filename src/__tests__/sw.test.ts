import { describe, it, expect, vi } from "vitest";

// Load the service worker script in a mock scope
function runSW() {
  const listeners: Record<string, Array<(e: unknown) => void>> = {};
  const selfMock: { addEventListener: (t: string, cb: (e: unknown)=>void)=>void; skipWaiting: ()=>void; clients: { claim: ()=>void } } = {
    addEventListener: (type: string, cb: (e: unknown)=>void) => {
      (listeners[type] ??= []).push(cb);
    },
    skipWaiting: vi.fn(),
    clients: { claim: vi.fn() },
  };
  // eslint-disable-next-line @typescript-eslint/no-implied-eval
  const code = String((globalThis as unknown as { __SW_SRC__: string }).__SW_SRC__);
  const fn = new Function("self", code);
  fn(selfMock);
  return { listeners, selfMock };
}

describe("service worker", () => {
  it("registers install/activate listeners", async () => {
    // Inline load file content via fs to avoid URL/fetch issues in JSDOM
    const { readFileSync } = await import("fs");
    const { fileURLToPath } = await import("url");
    const { dirname, resolve } = await import("path");
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    const swPath = resolve(__dirname, "../../public/sw.js");
    const src = readFileSync(swPath, "utf-8");
    (globalThis as unknown as { __SW_SRC__: string }).__SW_SRC__ = src;
    const { listeners, selfMock } = runSW();
    expect(Array.isArray(listeners.install)).toBe(true);
    expect(Array.isArray(listeners.activate)).toBe(true);
    // Simulate activate event
    const event: { waitUntil: (p: Promise<unknown>) => Promise<unknown> } = { waitUntil: (p) => p };
    listeners.activate[0](event);
    expect(selfMock.clients.claim).toHaveBeenCalled();
  });
});
