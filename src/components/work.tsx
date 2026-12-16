"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/content/site";
import { ProjectMedia } from "./project-media";

export function Work() {
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const chapters = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapters.current.forEach((c) => c && io.observe(c));
    return () => io.disconnect();
  }, []);

  const p = PROJECTS[active];

  return (
    <div
      className="showcase"
      style={
        {
          "--bg": p.theme.bg,
          "--fg": p.theme.fg,
          "--accent": p.theme.accent,
          "--muted": p.theme.muted,
        } as React.CSSProperties
      }
    >
      <div className="stage" aria-hidden={!desktop}>
        <div className="stage-hud">
          <span>
            <b>{p.index}</b> / {String(PROJECTS.length).padStart(2, "0")}
          </span>
          <span className="stage-name">{p.name}</span>
          <span className="stage-bar">
            <i style={{ transform: `scaleX(${(active + 1) / PROJECTS.length})` }} />
          </span>
        </div>
        {PROJECTS.map((proj, i) => (
          <div
            key={proj.slug}
            className={`stage-item ${i === active ? "on" : i < active ? "past" : "next"}`}
          >
            <div className="stage-inner">
              <ProjectMedia project={proj} playing={desktop && i === active} />
            </div>
          </div>
        ))}
      </div>

      <div className="chapters">
        {PROJECTS.map((proj, i) => (
          <article
            key={proj.slug}
            className={`chapter ${i === active ? "is-active" : ""}`}
            data-i={i}
            ref={(el) => {
              chapters.current[i] = el;
            }}
          >
            <div className="chapter-top">
              <span className="chapter-index">{proj.index}</span>
              <span className="chapter-meta">
                <span className="flag">{proj.market}</span>
                {proj.location} · {proj.year}
              </span>
            </div>
            <h3 className="chapter-name">{proj.name}</h3>
            {proj.alias && <p className="chapter-alias">{proj.alias}</p>}
            <p className="chapter-cat">{proj.category}</p>
            {!desktop && (
              <div className="chapter-media">
                <ProjectMedia project={proj} playing="inview" />
              </div>
            )}
            <p className="chapter-summary">{proj.summary}</p>
            <ul className="chapter-features">
              {proj.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="chapter-stack">
              {proj.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="chapter-links">
              {[proj.url, proj.url2].filter(Boolean).map((u) => (
                <a key={u} href={u} target="_blank" rel="noreferrer">
                  {u!.replace("https://", "")} <span aria-hidden>↗</span>
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
