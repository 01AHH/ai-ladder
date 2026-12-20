import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./interface.css";

/** The canonical home of this page is the copy on Arthur's blog, so search
 *  engines credit one URL instead of splitting rank across two. */
const CANONICAL = "https://arthur-hinton-portfolio.vercel.app/writing/ai-ladder";
const TITLE = "The AI Ladder: Use AI as an Agent or a Coding Tool";
const DESCRIPTION =
  "A practical guide to using AI. Learn the foundations everyone needs (prompting, session limits, memory, CLAUDE.md), then pick a path: AI agents that do work for you, or AI coding tools to build your own software.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  authors: [{ name: "Arthur Hinton", url: "https://arthur-hinton-portfolio.vercel.app" }],
  openGraph: { type: "article", url: CANONICAL, title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("ladder-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("theme-dark")}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700;800;900&family=Source+Serif+4:ital,opsz,wght@0,8..60,300..700;1,8..60,300..700&family=JetBrains+Mono:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
