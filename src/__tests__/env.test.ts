import { describe, it, expect, vi } from "vitest";

async function importEnv() {
  vi.resetModules();
  return (await import("@/schemas/env")).env;
}

describe("env schema", () => {
  it("uses default when undefined", async () => {
    const orig = process.env.NEXT_PUBLIC_APP_NAME;
    delete process.env.NEXT_PUBLIC_APP_NAME;
    const env = await importEnv();
    expect(env.NEXT_PUBLIC_APP_NAME).toBe("Areathis");
    if (orig) process.env.NEXT_PUBLIC_APP_NAME = orig;
  });

  it("parses provided value", async () => {
    const orig = process.env.NEXT_PUBLIC_APP_NAME;
    process.env.NEXT_PUBLIC_APP_NAME = "CustomApp";
    const env = await importEnv();
    expect(env.NEXT_PUBLIC_APP_NAME).toBe("CustomApp");
    if (orig) process.env.NEXT_PUBLIC_APP_NAME = orig; else delete process.env.NEXT_PUBLIC_APP_NAME;
  });
});
