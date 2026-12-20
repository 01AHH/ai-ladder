import { render, screen } from "@testing-library/react";
import { HeroMetrics, countDistinctTools } from "./HeroMetrics";
import { rungs, rungsInPath } from "@/content/rungs";

describe("countDistinctTools", () => {
  it("counts distinct tool strings across rungs", () => {
    const fixture = [{ tools: ["a", "b"] }, { tools: ["b", "c"] }];
    expect(countDistinctTools(fixture)).toBe(3);
  });
});

describe("HeroMetrics", () => {
  it("renders the four metrics with computed values", () => {
    render(<HeroMetrics />);
    expect(screen.getByText("foundations")).toBeInTheDocument();
    expect(
      screen.getByText(String(rungsInPath("foundations").length).padStart(2, "0"))
    ).toBeInTheDocument();
    expect(screen.getByText("paths to pick")).toBeInTheDocument();
    expect(screen.getByText("02")).toBeInTheDocument();
    expect(screen.getByText("tools mapped")).toBeInTheDocument();
    expect(
      screen.getByText(String(countDistinctTools(rungs)))
    ).toBeInTheDocument();
    expect(screen.getByText("tracking")).toBeInTheDocument();
  });
});
