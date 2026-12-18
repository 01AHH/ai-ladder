export type PathId = "foundations" | "agent" | "coding";

export type PathMeta = {
  id: PathId;
  /** Full label, e.g. "Path A · As an agent" */
  label: string;
  /** Short tag used in meta rows and the pipeline */
  short: string;
  /** Prefix for step labels: "" for foundations, "A" / "B" for the paths */
  prefix: string;
};

export const PATHS: Record<PathId, PathMeta> = {
  foundations: {
    id: "foundations",
    label: "Foundations · everyone",
    short: "Foundations",
    prefix: "",
  },
  agent: {
    id: "agent",
    label: "Path A · As an agent",
    short: "Path A",
    prefix: "A",
  },
  coding: {
    id: "coding",
    label: "Path B · As a coding tool",
    short: "Path B",
    prefix: "B",
  },
};

export const PATH_ORDER: PathId[] = ["foundations", "agent", "coding"];

/** Path B proof: tools I built for myself. */
export type Project = { name: string; what: string; url: string };

export const PORTFOLIO_URL = "https://arthur-hinton-portfolio.vercel.app/projects";

export const projects: Project[] = [
  { name: "Hangar", what: "Slides agent apps and Claude Code sessions in from the edge of the screen.", url: "https://github.com/01AHH/Hangar" },
  { name: "Meeting Notes", what: "Offline meeting recorder with local transcription and Notion sync.", url: "https://github.com/01AHH/meeting-notes" },
  { name: "Wisp", what: "Hold a key, talk, and the words appear at your cursor. On-device.", url: "https://github.com/01AHH/Wisp" },
  { name: "LiveWall", what: "Looping video wallpapers behind your desktop icons.", url: "https://github.com/01AHH/live-wallpaper-mac" },
  { name: "Deep Work To-Do", what: "One intention, a few targets, an optional timer.", url: "https://github.com/01AHH/minimal-deep-work-to-do-list-tracker" },
  { name: "LocalFrog", what: "A local-first SEO crawler. My replacement for a paid tool.", url: "https://github.com/01AHH/SEO-FROG-Opensource" },
  { name: "SnapMark", what: "Every screenshot straight to the clipboard, with a markup editor.", url: "https://github.com/01AHH/SnapMark" },
  { name: "Claude Waiting", what: "A menu-bar count of Claude Code sessions waiting on me.", url: "https://github.com/01AHH/claude-waiting-menubar" },
  { name: "AI Ladder", what: "This page. The repo is the content.", url: "https://github.com/01AHH/ai-ladder" },
];
