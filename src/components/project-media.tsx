"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/content/site";

type Video = Extract<Project["media"], { kind: "video" }>;

function fmtTime(s: number) {
  if (!Number.isFinite(s)) return "00:00";
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

function Lightbox({ media, title, onClose }: { media: Video; title: string; onClose: () => void }) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    return () => {
      window.removeEventListener("keydown", key);
      lenis?.start();
    };
  }, [onClose]);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Video ${title}`} onClick={onClose}>
      <div className="lightbox-bar">
        <span>{title}</span>
        <button type="button" onClick={onClose}>
          Tutup ✕
        </button>
      </div>
      <video
        src={media.src}
        poster={media.poster}
        controls
        autoPlay
        playsInline
        style={{ aspectRatio: `${media.w} / ${media.h}` }}
        onClick={(e) => e.stopPropagation()}
      />
    </div>,
    document.body,
  );
}

/** playing: true/false from the parent, or "inview" to self-manage with an observer (mobile). */
function VideoMedia({ project, playing }: { project: Project; playing: boolean | "inview" }) {
  const media = project.media as Video;
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (playing !== "inview" || !wrap.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "-15% 0px" });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, [playing]);

  const shouldPlay = !open && (playing === "inview" ? inView : playing);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (shouldPlay) v.play().catch(() => {});
    else v.pause();
  }, [shouldPlay]);

  // Progress + timecode are written straight to the DOM: no React re-render per frame.
  const onTime = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    if (bar.current) bar.current.style.transform = `scaleX(${v.duration ? v.currentTime / v.duration : 0})`;
    if (clock.current) clock.current.textContent = `${fmtTime(v.currentTime)} / ${fmtTime(v.duration)}`;
  };

  const url = project.url?.replace("https://", "") ?? project.slug;

  return (
    <div
      ref={wrap}
      className={`frame frame-${media.frame}`}
      style={{ "--ar": `${media.w} / ${media.h}` } as React.CSSProperties}
    >
      {media.frame === "browser" && (
        <div className="frame-bar">
          <i />
          <i />
          <i />
          <span>{url}</span>
        </div>
      )}
      <div className="frame-screen">
        <video
          ref={video}
          src={media.src}
          poster={media.poster}
          muted
          loop
          playsInline
          preload="none"
          onTimeUpdate={onTime}
        />
        <span className="frame-progress" ref={bar} />
      </div>
      <button type="button" className="frame-expand" onClick={() => setOpen(true)} aria-label={`Tonton video ${project.name} layar penuh`}>
        <span className="rec-dot" />
        <span ref={clock}>00:00 / 00:00</span>
        <span className="frame-expand-ico" aria-hidden>
          ⤢
        </span>
      </button>
      {open && <Lightbox media={media} title={project.name} onClose={() => setOpen(false)} />}
    </div>
  );
}

const TABLES = [
  { n: "T1", start: 3125, rate: 18, member: "Gold" },
  { n: "T2", start: 1810, rate: 18, member: null },
  { n: "T3", start: 0, rate: 18, member: null },
  { n: "S1", start: 5402, rate: 24, member: "Diamond" },
  { n: "S2", start: 742, rate: 24, member: null },
  { n: "T4", start: 2290, rate: 18, member: "Silver" },
];

function BreakshotMock({ playing }: { playing: boolean | "inview" }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (playing !== "inview" || !wrap.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, [playing]);

  const run = playing === "inview" ? inView : playing;
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [run]);

  return (
    <div ref={wrap} className="frame frame-mock" aria-label="Ilustrasi antarmuka Breakshot POS">
      <div className="bs-head">
        <b>Breakshot</b>
        <span>Floor · 6 meja</span>
        <span className="bs-live">
          <i /> Live
        </span>
      </div>
      <div className="bs-grid">
        {TABLES.map((t) => {
          const running = t.start > 0;
          const s = running ? t.start + tick : 0;
          const hh = Math.floor(s / 3600);
          const mm = Math.floor((s % 3600) / 60);
          const ss = s % 60;
          return (
            <div key={t.n} className={`bs-table ${running ? "run" : ""}`}>
              <div className="bs-row">
                <b>{t.n}</b>
                {t.member && <span className="bs-tier">{t.member}</span>}
              </div>
              <span className="bs-time">
                {running
                  ? `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`
                  : "--:--:--"}
              </span>
              <span className="bs-cost">{running ? `A$ ${((s / 3600) * t.rate).toFixed(2)}` : "Tersedia"}</span>
            </div>
          );
        })}
      </div>
      <p className="bs-note">Ilustrasi antarmuka · timer berjalan per detik</p>
    </div>
  );
}

export function ProjectMedia({ project, playing }: { project: Project; playing: boolean | "inview" }) {
  if (project.media.kind === "video") return <VideoMedia project={project} playing={playing} />;
  return <BreakshotMock playing={playing} />;
}
