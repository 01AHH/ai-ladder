"use client";

import {
  rungLabel,
  rungAnchor,
  rungsInPath,
  type Rung as RungType,
} from "@/content/rungs";
import { PATHS } from "@/content/paths";
import { REGION_CATEGORY } from "@/content/tree-nodes";
import { InspirationGallery } from "./InspirationGallery";
import { GenerateDemo } from "./GenerateDemo";
import { renderInlineMarkdown } from "./markdown";
import { EssayBlock, ClaudeMdSample, RepoCta } from "./RungExtras";

type Props = {
  rung: RungType;
  getContext: () => string;
};

/** Count of whole steps on this rung's path, e.g. "05" or "A3". */
function pathTotal(rung: RungType): string {
  const whole = rungsInPath(rung.path).filter((r) => Number.isInteger(r.number));
  const prefix = PATHS[rung.path].prefix;
  return prefix ? `${prefix}${whole.length}` : String(whole.length).padStart(2, "0");
}

function StepTag({ rung }: { rung: RungType }) {
  return (
    <span className="step">
      ↑ {PATHS[rung.path].short} · Step {rungLabel(rung)} of {pathTotal(rung)}
    </span>
  );
}

function CategoryTag({ rung }: { rung: RungType }) {
  const { label, color } = REGION_CATEGORY[rung.category];
  return (
    <span className="rung-category">
      <span className="dot" style={{ background: color }} />
      {label}
    </span>
  );
}

export function Rung({ rung, getContext }: Props) {
  const isClimax = rung.id === "skills";

  const meta = (
    <div className="rung-meta">
      <StepTag rung={rung} />
      <span>{rung.tagline}</span>
      <span>{rung.time}</span>
      <CategoryTag rung={rung} />
    </div>
  );

  const tools = rung.tools.length > 0 && (
    <div className="rung-tools">
      {rung.tools.map((t) => (
        <span key={t} className="chip">
          {t}
        </span>
      ))}
    </div>
  );

  if (isClimax) {
    return (
      <section
        className="scene rung climax"
        id={rungAnchor(rung)}
        data-scene-key={rung.sceneKey}
        data-ladder-key={rung.id}
      >
        <div className="scene-inner">
          <div className="rung-stage">
            <div className="climax-stamp">Where the agent gets opinions</div>
            <h2 className="rung-numeral">{rungLabel(rung)}</h2>
            <div className="rung-meta" style={{ marginTop: 12 }}>
              <StepTag rung={rung} />
              <span>{rung.tagline}</span>
              <CategoryTag rung={rung} />
            </div>
            <h3 className="rung-name">
              <em>{rung.name}.</em>
            </h3>
            <p className="rung-plain">{rung.plain}</p>
            {rung.crit && (
              <p className="crit">{renderInlineMarkdown(rung.crit)}</p>
            )}
          </div>

          <div className="rung-body">
            <p className="rung-def">{renderInlineMarkdown(rung.definition)}</p>

            <GenerateDemo rung={rung} getContext={getContext} />

            <section className="inspo shelf-inspo">
              <div className="inspo-label">
                <span>⌁ Your skill shelf · a few examples</span>
                <span className="what">(install one)</span>
              </div>
              <div className="shelf">
                {rung.skills?.map((s) => (
                  <div className="skill-card" key={s.name}>
                    <div className="top">
                      <span className="tag">{s.tag}</span>
                      <span className="name">{s.name}</span>
                    </div>
                    <div className="trigger">
                      <span className="when">Fires when</span>
                      {s.trigger}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <InspirationGallery rungId={rung.id} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="scene rung"
      id={rungAnchor(rung)}
      data-scene-key={rung.sceneKey}
        data-ladder-key={rung.id}
    >
      <div className="scene-inner">
        <div className="rung-stage">
          {meta}
          <h2
            className={`rung-numeral${
              Number.isInteger(rung.number) ? "" : " sub"
            }`}
          >
            {rungLabel(rung)}
            <span className="of">/{pathTotal(rung)}</span>
          </h2>
          <h3 className="rung-name">
            <em>{rung.name}.</em>
          </h3>
          <p className="rung-plain">{rung.plain}</p>
          {tools}
        </div>

        <div className="rung-body">
          <p className="rung-def">{renderInlineMarkdown(rung.definition)}</p>

          {rung.mediaImage && (
            <figure className="rung-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={rung.mediaImage.src}
                alt={rung.mediaImage.alt}
                loading="lazy"
              />
              {rung.mediaImage.caption && (
                <figcaption>{rung.mediaImage.caption}</figcaption>
              )}
            </figure>
          )}

          {rung.seedExample && (
            <div className="seed">
              <div className="seed-label">Seed example · generic</div>
              <div className="seed-text">{rung.seedExample}</div>
            </div>
          )}

          <RepoCta rungId={rung.id} />

          <EssayBlock essay={rung.essay} />

          <ClaudeMdSample rungId={rung.id} />

          <GenerateDemo rung={rung} getContext={getContext} />

          <InspirationGallery rungId={rung.id} />
        </div>
      </div>
    </section>
  );
}
