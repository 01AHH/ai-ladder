import { rungs } from "./rungs";
import { NODES, REGION_CATEGORY, type NodeId } from "./tree-nodes";

/** Essay rungs that have a matching node on the tree. Planning and CLAUDE.md
 *  have no node of their own, so they're tagged by hand. */
const TREE_NODE: Record<string, NodeId> = {
  prompting: "prompting",
  "vibe-coding": "vibe",
  "coding-agents": "agents",
  skills: "skills",
  "session-limits": "sessions",
  memory: "memory",
  "repo-structure": "repo",
  apis: "apis",
  "integrated-systems": "integrated",
};

describe("rung categories", () => {
  it("every rung has a known tree category", () => {
    for (const r of rungs) {
      expect(REGION_CATEGORY[r.category]).toBeDefined();
    }
  });

  it("matches the category of its node on the tree", () => {
    for (const [rungId, nodeId] of Object.entries(TREE_NODE)) {
      const rung = rungs.find((r) => r.id === rungId)!;
      expect(rung, rungId).toBeDefined();
      expect(rung.category, rungId).toBe(NODES[nodeId].region);
    }
  });

  it("planning is the first rung, numbered 0.5", () => {
    expect(rungs[0].id).toBe("planning");
    expect(rungs[0].number).toBe(0.5);
  });
});
