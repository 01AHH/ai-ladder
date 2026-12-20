# Two paths: foundations, then a fork

## Why

The page reads as one ladder with one top. That isn't how AI actually gets used.
After a shared set of basics there are two different jobs you can give it, and
people blur them together:

1. **As an agent**: a personal execution assistant that goes off and does work
   for you. Much fantasised about, mostly faked on social media, done well by
   only a handful of people.
2. **As a coding tool**: building your own software to make life easier. This
   is the path that is killing SaaS, because anyone can now build their own
   tool.

## Structure

```
Hero
Foundations      Planning (0.5) · Prompting (01) · Session limits (02)
                 Memory (03) · CLAUDE.md (3.5)
The fork         "Two ways to use it": two cards linking to each path
Path A · Agent   intro (honest take + "send me yours")
                 A1 Handing off work (NEW) · A2 Skills · A3 Integrated systems
Path B · Coding  intro (SaaS is dead + the portfolio projects as proof)
                 B1 Vibe coding · B2 Coding agents · B3 Repo structure · B4 APIs
Closing note
```

The foundations are what stop the AI from guessing: memory and MD files give an
agent real knowledge so it doesn't hallucinate.

## Data model

- `Rung.path: "foundations" | "agent" | "coding"`, numbered within its path.
- `PATHS` metadata in `content/paths.ts`: label, short tag, label prefix (`""`,
  `A`, `B`).
- `rungLabel(r)` gives `0.5`, `01`, `3.5`, `A1`, `B4`. `rungAnchor(r)` gives
  `rung-<id>`. Anchors move from `#rung-<number>` to `#rung-<id>`.
- The next rung (used for bridges and the coach prompt) stays inside the path.

## Surfaces

- **EditorialPage**: hero copy reframed around foundations plus two paths. Bridges
  appear only between rungs in the same path. New `PathFork` and `PathIntro`
  sections. Scroll tracking also records a per-section ladder key, so the side
  ladder and pipeline highlight the exact step.
- **RungPipeline**: three labelled groups (Foundations, A, B).
- **LadderViz**: ticks are built from the data, not hard-coded.
- **HeroMetrics**: "02 paths to pick", steps mapped, tools mapped, tracking.
- **Rung**: meta shows the path ("Foundations · 03", "Path A · A2").
- **Dark mode RungGrid**: grouped by path, with a header per group.
- **API route**: `nextRung` is limited to the same path.

## Assumptions to confirm

- Path A tools: ChatGPT agent, Claude Cowork, Claude Code.
- Portfolio claim: "built in one day", as the owner stated.
