"use client";
/**
 * Minimal Skill Tree using react-d3-tree
 * - Renders a simple tree from props; selection not persisted yet.
 */
import React, { memo, useMemo } from "react";
import dynamic from "next/dynamic";

// react-d3-tree depends on DOM; import client-only
// Deaktiviert bis kompatible Version installiert ist; verhindert TS-Errors im Build
const Tree = (() => null) as unknown as React.ComponentType<Record<string, unknown>>;

export type SkillNode = {
  name: string;
  attributes?: Record<string, string | number>;
  children?: SkillNode[];
};

type Props = { data: SkillNode };

function SkillTreeImpl(_props: Props) {
  const layout = useMemo(() => ({ separation: { siblings: 1, nonSiblings: 1.2 } }), []);
  return (
    <div className="card bg-base-200 shadow">
      <div className="card-body">
        <h3 className="card-title">Skill Tree</h3>
        <div style={{ width: "100%", height: 320 }}>
          {/* Placeholder until react-d3-tree is pinned */}
          <div className="opacity-70">Skill tree placeholder</div>
        </div>
      </div>
    </div>
  );
}

export const SkillTree = memo(SkillTreeImpl);


