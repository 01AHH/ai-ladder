import { rungs, rungsInPath } from "@/content/rungs";

export function countDistinctTools(list: { tools: string[] }[]): number {
  return new Set(list.flatMap((r) => r.tools)).size;
}

export function HeroMetrics() {
  const foundations = rungsInPath("foundations").length;
  const metrics = [
    { n: String(foundations).padStart(2, "0"), label: "foundations" },
    { n: "02", label: "paths to pick", accent: true },
    { n: String(countDistinctTools(rungs)), label: "tools mapped" },
    { n: "00", label: "tracking" },
  ];
  return (
    <div className="metrics" role="list" aria-label="This page in numbers">
      {metrics.map((m) => (
        <div
          className="metric"
          role="listitem"
          key={m.label}
          data-accent={m.accent ? "true" : undefined}
        >
          <span className="metric-n">{m.n}</span>
          <span className="metric-label">{m.label}</span>
        </div>
      ))}
    </div>
  );
}
