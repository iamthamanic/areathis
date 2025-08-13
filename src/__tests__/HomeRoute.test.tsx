import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
import Home from "@/app/page";

describe("Home route", () => {
  it("renders Areathis title and three slots", async () => {
    render(<Home />);
    expect(screen.getByText(/Areathis/)).toBeInTheDocument();
    expect((await screen.findAllByText(/Slot 1/)).length).toBeGreaterThan(0);
    expect((await screen.findAllByText(/Slot 2/)).length).toBeGreaterThan(0);
    expect((await screen.findAllByText(/Slot 3/)).length).toBeGreaterThan(0);
  });
});
