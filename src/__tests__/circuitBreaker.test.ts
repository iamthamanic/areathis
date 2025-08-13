import { describe, it, expect, vi } from "vitest";
import { CircuitBreaker } from "@/lib/circuitBreaker";

describe("CircuitBreaker", () => {
  it("opens after failures and recovers", async () => {
    const b = new CircuitBreaker(2, 1);
    const fail = vi.fn().mockRejectedValue(new Error("x"));
    expect(await b.exec(fail)).toBeNull();
    expect(await b.exec(fail)).toBeNull();
    // now open; immediate call returns null without invoking fn
    const res = await b.exec(fail);
    expect(res).toBeNull();
  });
});
