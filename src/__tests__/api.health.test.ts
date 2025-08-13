import { describe, it, expect } from "vitest";
import { GET } from "@/app/api/health/route";

describe("/api/health", () => {
  it("returns ok true", async () => {
    const res = await GET();
    const json = await res.json();
    expect(json.ok).toBe(true);
  });
});
