import { rungsInPath, rungAnchor } from "@/content/rungs";
import { PATHS, PORTFOLIO_URL, projects, type PathId } from "@/content/paths";

const LINKEDIN = "https://www.linkedin.com/in/arthur-hinton/";

export function pathAnchor(path: PathId): string {
  return `path-${path}`;
}

/** The split after the foundations: two cards, one per path. */
export function PathFork() {
  return (
    <section className="scene fork" id="fork" data-scene-key="hero" data-ladder-key="fork">
      <div className="scene-inner">
        <div className="fork-eyebrow">⑂ The fork</div>
        <h2>
          Now there are <em>two ways</em> to use it.
        </h2>
        <p className="fork-lede">
          Up to here, everyone learns the same things. From here, it splits.
          This isn&apos;t one ladder with one top. There are two different jobs
          you can give AI, and most people blur them together. They&apos;re
          different skills, and they pay off in different ways.
        </p>

        <div className="fork-cards">
          <a className="fork-card" href={`#${pathAnchor("agent")}`}>
            <span className="fork-tag">{PATHS.agent.short}</span>
            <span className="fork-title">
              As an <em>agent</em>
            </span>
            <span className="fork-body">
              A personal execution assistant that goes off and does work for
              you. What everyone fantasises about, and what very few people
              actually have working.
            </span>
            <span className="fork-steps">
              {rungsInPath("agent").map((r) => r.name).join(" · ")}
            </span>
            <span className="fork-go">Take path A ↓</span>
          </a>
          <a className="fork-card" href={`#${pathAnchor("coding")}`}>
            <span className="fork-tag">{PATHS.coding.short}</span>
            <span className="fork-title">
              As a <em>coding tool</em>
            </span>
            <span className="fork-body">
              Build the software that makes your life easier. Your own tools,
              not someone else&apos;s subscription. This is the one quietly
              killing SaaS.
            </span>
            <span className="fork-steps">
              {rungsInPath("coding").map((r) => r.name).join(" · ")}
            </span>
            <span className="fork-go">Take path B ↓</span>
          </a>
        </div>

        <aside className="note">
          <span className="note-eyebrow">You don&apos;t have to pick</span>
          <p className="note-body">
            Most people end up doing both. But knowing which one you&apos;re
            doing <em>stops you judging one by the other&apos;s standards</em>.
          </p>
        </aside>
      </div>
    </section>
  );
}

function PathHead({ path }: { path: PathId }) {
  const first = rungsInPath(path)[0];
  return (
    <div className="path-head">
      <span className="path-tag">{PATHS[path].label}</span>
      {first && (
        <a className="path-skip" href={`#${rungAnchor(first)}`}>
          Skip to the steps ↓
        </a>
      )}
    </div>
  );
}

export function AgentPathIntro() {
  return (
    <section
      className="scene path-intro"
      id={pathAnchor("agent")}
      data-scene-key="integrated"
      data-ladder-key="path-agent"
    >
      <div className="scene-inner">
        <PathHead path="agent" />
        <h2>
          A personal assistant that <em>does the work</em>.
        </h2>
        <p className="path-lede">
          This is the one everyone fantasises about: the agent that clears your
          inbox, chases the invoices and writes the report while you sleep.
          It&apos;s also the one most people on social media are pretending to
          have.
        </p>
        <p className="path-lede">
          Honestly? I&apos;ve only seen it done well once or twice, by a
          handful of people. The tools are there. ChatGPT, Claude Cowork and
          Claude Code can all take a task and run with it. What&apos;s missing
          is usually everything underneath: the context that stops it guessing,
          and a job narrow enough to actually finish.
        </p>
        <p className="path-lede">
          Where I think the value really is: <em>small, boring, recurring
          jobs</em> with a clear finish line and you checking the result. Not
          &ldquo;run my business&rdquo;. &ldquo;Every Monday, draft the
          update.&rdquo; Get one of those working and you&apos;ll learn more
          than any demo will teach you.
        </p>
        <aside className="note">
          <span className="note-eyebrow">Got one working?</span>
          <p className="note-body">
            If you&apos;ve built an agent that genuinely does work for you,{" "}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              send it to me
            </a>
            . <em>I&apos;d love to see it.</em>
          </p>
        </aside>
      </div>
    </section>
  );
}

export function CodingPathIntro() {
  return (
    <section
      className="scene path-intro"
      id={pathAnchor("coding")}
      data-scene-key="vibe"
      data-ladder-key="path-coding"
    >
      <div className="scene-inner">
        <PathHead path="coding" />
        <h2>
          Build the software you <em>wish existed</em>.
        </h2>
        <p className="path-lede">
          This is the path that&apos;s killing SaaS. When anyone can describe a
          tool and have a working version by the evening, paying every month
          for someone else&apos;s version of it starts to look strange.
        </p>
        <p className="path-lede">
          This isn&apos;t theory for me. In one day I built every one of these,
          all open source, all because I wanted them to exist:
        </p>

        <ul className="projects" aria-label="Tools I built for myself">
          {projects.map((p) => (
            <li key={p.name}>
              <a href={p.url} target="_blank" rel="noopener noreferrer">
                <span className="project-name">{p.name} ↗</span>
                <span className="project-what">{p.what}</span>
              </a>
            </li>
          ))}
        </ul>
        <a
          className="projects-all"
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          See them all ↗
        </a>

        <p className="path-lede">
          Your list will look different. The tracker for the thing your team
          keeps in a spreadsheet. The dashboard nobody would ever sell you. The
          steps below are how you get from an idea to a tool you actually use.
        </p>
      </div>
    </section>
  );
}
