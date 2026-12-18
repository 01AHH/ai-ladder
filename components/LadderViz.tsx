"use client";

import { useEffect, useRef, useState } from "react";
import { rungsInPath, rungLabel, rungAnchor } from "@/content/rungs";
import { PATH_ORDER, PATHS } from "@/content/paths";

type Tick = {
  key: string;
  href: string;
  y: number;
  label: string;
  /** Sub-steps (e.g. 3.5) draw a shorter rung */
  sub?: boolean;
};

/** Ticks follow the page: hero, foundations, the fork, path A, path B, the note. */
function buildTicks(): Tick[] {
  const raw: Omit<Tick, "y">[] = [{ key: "hero", href: "#hero", label: "00" }];
  for (const path of PATH_ORDER) {
    if (path === "agent") raw.push({ key: "fork", href: "#fork", label: "⑂" });
    if (path !== "foundations") {
      raw.push({
        key: `path-${path}`,
        href: `#path-${path}`,
        label: PATHS[path].prefix,
      });
    }
    for (const r of rungsInPath(path)) {
      raw.push({
        key: r.id,
        href: `#${rungAnchor(r)}`,
        label: rungLabel(r),
        sub: !Number.isInteger(r.number),
      });
    }
  }
  raw.push({ key: "step", href: "#step", label: "⚑" });
  const top = 40;
  const bottom = 790;
  const gap = (bottom - top) / (raw.length - 1);
  return raw.map((t, i) => ({ ...t, y: Math.round(top + i * gap) }));
}

const TICKS = buildTicks();

type Props = {
  activeKey: string;
};

export function LadderViz({ activeKey }: Props) {
  const climberRef = useRef<SVGGElement>(null);
  const [climberY, setClimberY] = useState(40);

  useEffect(() => {
    const tick = TICKS.find((t) => t.key === activeKey);
    if (tick) setClimberY(tick.y);
  }, [activeKey]);

  function onTickClick(href: string) {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <aside className="ladder-viz" aria-hidden="true">
      <div className="lv-cap">
        ↑ <span className="you">You</span>
      </div>
      <svg className="lv-svg" viewBox="0 0 110 820" preserveAspectRatio="xMidYMid meet">
        <line className="lv-rail" x1="34" x2="34" y1="20" y2="800" />
        <line className="lv-rail" x1="86" x2="86" y1="20" y2="800" />

        {TICKS.map((t) => (
          <g
            key={t.key}
            className={`lv-rung${t.sub ? " sub" : ""}${activeKey === t.key ? " active" : ""}`}
          >
            <rect
              className="lv-rung-hit"
              x="0"
              y={t.y - 16}
              width="110"
              height="32"
              onClick={() => onTickClick(t.href)}
            />
            <line
              className="lv-rung-bar"
              x1={t.sub ? 46 : 34}
              x2={t.sub ? 74 : 86}
              y1={t.y}
              y2={t.y}
            />
            <text className="lv-rung-num" x="22" y={t.y + 4} textAnchor="end">
              {t.label}
            </text>
          </g>
        ))}

        <g
          ref={climberRef}
          className="lv-climber"
          style={{ transform: `translateY(${climberY - 40}px)` }}
        >
          <line className="lv-climber-bar" x1="34" x2="86" y1="40" y2="40" />
          <circle className="lv-climber-dot-l" cx="34" cy="40" r="5" />
          <circle className="lv-climber-dot-r" cx="86" cy="40" r="5" />
        </g>
      </svg>
      <div className="lv-foot">↓ Scroll to climb</div>
    </aside>
  );
}
