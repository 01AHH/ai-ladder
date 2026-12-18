import { render, screen } from "@testing-library/react";
import { RungPipeline } from "./RungPipeline";
import { rungs, rungLabel, rungAnchor } from "@/content/rungs";

const mainRungs = rungs.filter((r) => Number.isInteger(r.number));
const subRungs = rungs.filter((r) => !Number.isInteger(r.number));

describe("RungPipeline", () => {
  it("renders one chip per whole step, linking to its anchor", () => {
    render(<RungPipeline activeKey="hero" />);
    for (const r of mainRungs) {
      const chip = screen.getByRole("link", { name: `${rungLabel(r)} ${r.name}` });
      expect(chip).toHaveAttribute("href", `#${rungAnchor(r)}`);
    }
  });

  it("groups the steps into foundations and the two paths", () => {
    const { container } = render(<RungPipeline activeKey="hero" />);
    const groups = [...container.querySelectorAll(".pipe-group")].map(
      (g) => (g as HTMLElement).dataset.path,
    );
    expect(groups).toEqual(["foundations", "agent", "coding"]);
  });

  it("marks the chip matching activeKey as active", () => {
    render(<RungPipeline activeKey="coding-agents" />);
    const active = screen.getByRole("link", { name: "B2 Coding agents" });
    expect(active.className).toContain("active");
    const inactive = screen.getByRole("link", { name: "01 Prompting" });
    expect(inactive.className).not.toContain("active");
  });

  it("renders sub-steps as tick links with their names", () => {
    render(<RungPipeline activeKey="hero" />);
    for (const s of subRungs) {
      const tick = screen.getByRole("link", { name: `${rungLabel(s)} — ${s.name}` });
      expect(tick).toHaveAttribute("href", `#${rungAnchor(s)}`);
    }
  });
});
