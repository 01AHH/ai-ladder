import { rungsInPath, rungLabel, rungAnchor, type Rung } from "@/content/rungs";
import { PATH_ORDER, PATHS } from "@/content/paths";

const SCENE_COLOR: Record<string, string> = {
  prompting: "#4D6A3A",
  vibe: "#DD7A3E",
  agents: "#3D2858",
  skills: "#3F4F58",
  memory: "#A88B62",
  repo: "#C99A1E",
  apis: "#1F5266",
  integrated: "#D67054",
};

const tick = (s: Rung) => (
  <a
    key={s.id}
    className="pipe-tick"
    href={`#${rungAnchor(s)}`}
    title={`${rungLabel(s)} — ${s.name}`}
    aria-label={`${rungLabel(s)} — ${s.name}`}
  />
);

/** One labelled row of chips per path; sub-steps render as ticks between chips. */
export function RungPipeline({ activeKey }: { activeKey: string }) {
  return (
    <nav className="pipeline-wrap" aria-label="Jump to a step">
      <div className="pipe-head">
        <span className="lead">
          <span className="arrow">↓</span>Foundations, then two paths
        </span>
        <span>Jump to any</span>
      </div>
      {PATH_ORDER.map((path) => {
        const list = rungsInPath(path);
        const main = list.filter((r) => Number.isInteger(r.number));
        const before = list.filter(
          (r) => !Number.isInteger(r.number) && r.number < main[0].number,
        );
        const after = (n: number) =>
          list.filter((r) => !Number.isInteger(r.number) && Math.floor(r.number) === n);
        return (
          <div className="pipe-group" key={path} data-path={path}>
            <span className="pipe-group-label">{PATHS[path].short}</span>
            <div className="pipeline">
              {main.map((r, i) => (
                <span key={r.id} className="pipe-seg">
                  {i === 0 && before.length > 0 && (
                    <span className="pipe-link">{before.map(tick)}</span>
                  )}
                  <a
                    className={`pipe-chip${r.id === activeKey ? " active" : ""}`}
                    href={`#${rungAnchor(r)}`}
                    aria-label={`${rungLabel(r)} ${r.name}`}
                    style={{
                      ["--pipe-color" as string]:
                        SCENE_COLOR[r.sceneKey] ?? "var(--accent)",
                    }}
                  >
                    <span className="pipe-num">{rungLabel(r)}</span>
                    <span className="pipe-name">{r.name}</span>
                  </a>
                  {(i < main.length - 1 || after(r.number).length > 0) && (
                    <span className="pipe-link">{after(r.number).map(tick)}</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
