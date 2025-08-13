import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render } from "@testing-library/react";
import { SWRegister } from "@/components/SWRegister";

describe("SWRegister", () => {
  beforeEach(() => {
    // @ts-expect-error mock
    global.navigator.serviceWorker = { register: vi.fn().mockResolvedValue({}) };
  });
  it("registers sw in production", async () => {
    vi.stubEnv("NODE_ENV", "production");
    render(<SWRegister />);
    expect((navigator.serviceWorker.register as unknown as ReturnType<typeof vi.fn>)).toHaveBeenCalledWith("/sw.js");
    vi.unstubAllEnvs();
  });
});


