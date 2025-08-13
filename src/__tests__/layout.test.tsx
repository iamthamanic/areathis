import React from "react";
import { describe, it, expect, vi } from "vitest";
vi.mock("@/app/globals.css", () => ({}));
import RootLayout, { metadata } from "@/app/layout";

describe("RootLayout", () => {
  it("exports metadata and renders children", () => {
    expect(metadata.title).toBe("Areathis");
    const el = RootLayout({ children: <div>child</div> });
    // layout is a function component returning JSX
    expect(JSON.stringify(el)).toContain("child");
  });
});
