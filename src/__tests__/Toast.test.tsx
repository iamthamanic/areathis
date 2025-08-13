import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { Toast } from "@/components/Toast";

describe("Toast", () => {
  it("auto-dismisses after duration", async () => {
    vi.useFakeTimers();
    render(<Toast message="Hi" durationMs={1000} />);
    expect(screen.getByText(/Hi/)).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    // Let the effects flush
    await Promise.resolve();
    expect(screen.queryByText(/Hi/)).toBeNull();
    vi.useRealTimers();
  });
});
