import { rungs, rungLabel, nextRungInPath } from "./rungs";
import { PATH_ORDER } from "./paths";
import { NODES, REGION_CATEGORY, type NodeId } from "./tree-nodes";

/** Essay rungs that have a matching node on the tree. Planning and CLAUDE.md
 *  have no node of their own, so they're tagged by hand. */
const TREE_NODE: Record<string, NodeId> = {
  prompting: "prompting",
  delegating: "cowork",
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

describe("paths", () => {
  it("runs foundations, then path A, then path B, with no interleaving", () => {
    const seen = rungs.map((r) => r.path).filter((p, i, a) => a[i - 1] !== p);
    expect(seen).toEqual(PATH_ORDER);
  });

  it("gives every rung a unique label", () => {
    const labels = rungs.map(rungLabel);
    expect(new Set(labels).size).toBe(labels.length);
    expect(rungLabel(rungs.find((r) => r.id === "skills")!)).toBe("A2");
    expect(rungLabel(rungs.find((r) => r.id === "apis")!)).toBe("B4");
  });

  it("bridge targets point at the next rung on the same path", () => {
    for (const r of rungs) {
      const next = nextRungInPath(r);
      expect(r.bridgeTarget?.id ?? null, r.id).toBe(next?.id ?? null);
    }
  });
});
