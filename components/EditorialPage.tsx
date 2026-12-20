"use client";

import { Fragment, useEffect, useRef, useState, type ComponentType } from "react";
import { rungs, rungsInPath, rungLabel, rungAnchor } from "@/content/rungs";
import { PATH_ORDER, type PathId } from "@/content/paths";
import { ContextInput } from "@/components/ContextInput";
import { Definitions } from "@/components/Definitions";
import { Rung } from "@/components/Rung";
import { Bridge } from "@/components/Bridge";
import { HeroMetrics } from "@/components/HeroMetrics";
import { RungPipeline } from "@/components/RungPipeline";
import { LadderViz } from "@/components/LadderViz";
import { TabNav } from "@/components/tree/TabNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  PathFork,
  AgentPathIntro,
  CodingPathIntro,
} from "@/components/PathSections";
import type { Theme } from "@/lib/useTheme";

/** Top-bar readout for the non-rung sections. Rungs use their own label. */
const SECTION_READOUT: Record<string, { n: string; label: string }> = {
  hero: { n: "00", label: "Start" },
  fork: { n: "⑂", label: "The fork" },
  "path-agent": { n: "A", label: "As an agent" },
  "path-coding": { n: "B", label: "As a coding tool" },
  step: { n: "⌂", label: "A note" },
};

function readout(key: string): { n: string; label: string } {
  const rung = rungs.find((r) => r.id === key);
  if (rung) return { n: rungLabel(rung), label: rung.name };
  return SECTION_READOUT[key] ?? SECTION_READOUT.hero;
}

const PATH_INTRO: Partial<Record<PathId, ComponentType>> = {
  agent: AgentPathIntro,
  coding: CodingPathIntro,
};

type Props = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  context: string;
  setContext: (v: string) => void;
  activeScene: string;
  setActiveScene: (s: string) => void;
};

export function EditorialPage({
  theme,
  setTheme,
  context,
  setContext,
  activeScene,
  setActiveScene,
}: Props) {
  const contextRef = useRef(context);
  contextRef.current = context;
  // Which section the reader is on: a rung id, or hero / fork / path-* / step.
  const [activeKey, setActiveKey] = useState("hero");

  // Scroll-driven scene class on <body>. Pick the bg-element whose center
  // is closest to viewport center; toggle body class for the palette morph.
  useEffect(() => {
    function update() {
      const els = document.querySelectorAll<HTMLElement>("[data-scene-key]");
      const center = window.innerHeight * 0.4;
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        if (
          rect.top < window.innerHeight * 0.6 &&
          rect.bottom > window.innerHeight * 0.2
        ) {
          const dist = Math.abs(mid - center);
          if (dist < bestDist) {
            bestDist = dist;
            best = el;
          }
        }
      });
      if (best) {
        const el = best as HTMLElement;
        const key = el.dataset.sceneKey;
        if (key && key !== activeScene) setActiveScene(key);
        const ladderKey = el.dataset.ladderKey;
        if (ladderKey) setActiveKey(ladderKey);
      }
    }
    update();
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, [activeScene, setActiveScene]);

  // Apply scene class to body so the palette tokens morph globally.
  // Cleanup on unmount so dark mode doesn't inherit a stale scene class.
  useEffect(() => {
    const cls = `scene-${activeScene}`;
    document.body.classList.forEach((c) => {
      if (c.startsWith("scene-") && c !== cls) {
        document.body.classList.remove(c);
      }
    });
    if (!document.body.classList.contains(cls)) {
      document.body.classList.add(cls);
    }
    return () => {
      document.body.classList.forEach((c) => {
        if (c.startsWith("scene-")) document.body.classList.remove(c);
      });
    };
  }, [activeScene]);

  return (
    <div className="editorial-root">
      <header className="topbar">
        <div className="topbar-left">
          <TabNav theme="light" />
          <div className="mark">
            THE&nbsp;AI&nbsp;LADDER<span className="dot">.</span>
          </div>
        </div>
        <div className="topbar-right">
          <div className="scene-readout">
            <span className="n">{readout(activeKey).n}</span>
            <span className="label">{readout(activeKey).label}</span>
          </div>
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <a className="climb-cta" href={`#${rungAnchor(rungs[0])}`}>
            <span className="full">Start climbing</span>
            <span className="short">Climb</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </header>

      <LadderViz activeKey={activeKey} />

      <main>
        <section
          className="scene hero"
          id="hero"
          data-scene-key="hero"
          data-ladder-key="hero"
        >
          <div className="scene-inner">
            <div className="eyebrow">
              <span className="pip" />
              A field guide to what's actually possible with AI right now
              <span className="eyebrow-sep">·</span>
              <a
                className="author"
                href="https://www.linkedin.com/in/arthur-hinton/"
                target="_blank"
                rel="noopener noreferrer"
              >
                by Arthur Hinton ↗
              </a>
            </div>

            <Definitions />

            <h1>
              Knowing the next step in your AI journey is hard when you
              don&apos;t know what&apos;s <em>possible</em>.
            </h1>

            <p className="lede">
              Most people stop at ChatGPT and assume that&apos;s the ceiling.
              It isn&apos;t. But it isn&apos;t one ladder either. There are a
              few foundations everyone should learn, and then the road splits
              in two: using AI <em>as an agent</em> that does work for you, or{" "}
              <em>as a coding tool</em> to build your own software.
            </p>
            <p className="lede">
              I built this because smart people kept asking me how I use AI
              and what was actually possible with it. Every conversation hit
              the same wall: I couldn&apos;t tell where they were on their
              AI journey, and they couldn&apos;t picture what one step up
              looked like. This is the map.
            </p>

            <HeroMetrics />

            <aside className="note">
              <span className="note-eyebrow">On order</span>
              <p className="note-body">
                Two paths, not one process to follow.{" "}
                <em>Learn the foundations, then pick the path that fits what
                you actually want from AI</em>, or walk both. This is just how
                I see it.
              </p>
            </aside>

            <ContextInput value={context} onChange={setContext} />

            <RungPipeline activeKey={activeKey} />

            <div className="scroll-hint">
              <span>Or just scroll</span>
              <span className="arr">↓</span>
            </div>
          </div>
        </section>

        {PATH_ORDER.map((path) => {
          const Intro = PATH_INTRO[path];
          const list = rungsInPath(path);
          return (
            <Fragment key={path}>
              {path === "agent" && <PathFork />}
              {Intro && <Intro />}
              {list.map((r, i) => {
                const prevRung = list[i - 1];
                return (
                  <div key={r.id}>
                    {prevRung && (
                      <Bridge
                        uptag={prevRung.bridgeUptag}
                        line={prevRung.socraticBridge}
                        sceneKey={prevRung.sceneKey}
                        ladderKey={prevRung.id}
                      />
                    )}
                    <Rung rung={r} getContext={() => contextRef.current} />
                  </div>
                );
              })}
              {path === "foundations" && list.length > 0 && (
                <Bridge
                  uptag={list[list.length - 1].bridgeUptag}
                  line={list[list.length - 1].socraticBridge}
                  sceneKey={list[list.length - 1].sceneKey}
                  ladderKey={list[list.length - 1].id}
                />
              )}
            </Fragment>
          );
        })}

        <section
          className="scene step"
          id="step"
          data-scene-key="step"
          data-ladder-key="step"
        >
          <div className="scene-inner">
            <aside className="note">
              <span className="note-eyebrow">The one rule</span>
              <p className="note-body">
                If you don&apos;t know how to do something with AI,{" "}
                <em>just ask AI how to do it</em>. That&apos;s the general
                rule everything else on this page rests on.
              </p>
            </aside>

            <div className="step-eyebrow">
              <span>⌂ A note</span>
            </div>
            <h2>
              This is just my <em>take</em>, today.
            </h2>
            <p className="step-lede">
              If you disagree, think a step is missing, or reckon there&apos;s
              a third path,{" "}
              <a
                href="https://www.linkedin.com/in/arthur-hinton/"
                target="_blank"
                rel="noopener noreferrer"
              >
                tell me on LinkedIn
              </a>
              . I&apos;ll update this page as I hear what people say and as I
              learn more.
            </p>
          </div>
        </section>
      </main>

      <footer className="site">
        <div className="colophon">
          Set in Instrument Serif, Inter &amp; JetBrains Mono on warm paper.
          Composed in one page, one column, two paths. No tracking. No
          newsletter signup. Open source on{" "}
          <a href="https://github.com/01AHH/ai-ladder">GitHub</a>, MIT licensed.
          Fork it, bring your own{" "}
          <a href="https://console.anthropic.com/">Anthropic key</a>, make it
          yours.
        </div>
        <div className="wink">
          the repo is the content<span className="dot">.</span>
        </div>
      </footer>
    </div>
  );
}
