import { describe, it, expect } from "vitest";
import { createToken, provide, resolve } from "@/lib/di";
import { EventBus } from "@/lib/events";

describe("DI and EventBus edge cases", () => {
  it("resolve returns fallback when not provided", () => {
    const T = createToken<number>("num");
    const value = resolve(T, 42);
    expect(value).toBe(42);
  });

  it("EventBus emits only to registered handlers", () => {
    type E = { ping: { msg: string } };
    const bus = new EventBus<E>();
    let called = 0;
    const off = bus.on("ping", () => { called++; });
    bus.emit("ping", { msg: "hi" });
    off();
    bus.emit("ping", { msg: "again" });
    expect(called).toBe(1);
  });
});


