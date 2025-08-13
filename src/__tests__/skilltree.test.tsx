import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkillTree, type SkillNode } from "@/features/skills/SkillTree";

describe("SkillTree", () => {
  it("renders placeholder", () => {
    const data: SkillNode = { name: "root", children: [{ name: "A" }] };
    render(<SkillTree data={data} />);
    expect(screen.getByText(/Skill tree placeholder/i)).toBeInTheDocument();
  });
});


