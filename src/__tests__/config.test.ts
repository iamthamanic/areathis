import { describe, it, expect } from "vitest";
import nextConfig from "../../next.config";
import tailwindConfig from "../../tailwind.config";

describe("configs", () => {
  it("next has headers configured", async () => {
    expect(typeof nextConfig.headers).toBe("function");
  });
  it("tailwind has daisyui configuration", () => {
    const cfg = tailwindConfig as unknown as { daisyui: { themes: string[] } };
    expect(Array.isArray(cfg.daisyui.themes)).toBe(true);
    expect(cfg.daisyui.themes).toContain("light");
  });
});
