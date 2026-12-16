"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * First-visit intro: the brand mark's bars rise, a hairline progress bar fills,
 * then the panel lifts away. Shown once per session.
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const done = () => {
      root.classList.add("is-ready");
      window.dispatchEvent(new Event("site:ready"));
    };
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || sessionStorage.getItem("sad-intro")) {
      ref.current?.remove();
      done();
      return;
    }
    const el = ref.current!;
    const q = gsap.utils.selector(el);
    const obj = { v: 0 };
    // A context so cleanup restores inline styles (StrictMode runs effects twice in dev).
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(
        q(".pre-mark i"),
        { scaleY: 0, duration: 0.7, ease: "expo.out", stagger: 0.08 },
        0,
      )
        .from(
          q(".pre-name, .pre-foot > *"),
          {
            autoAlpha: 0,
            y: 8,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.05,
          },
          0.15,
        )
        .to(
          obj,
          {
            v: 100,
            duration: 1.3,
            ease: "power2.inOut",
            onUpdate: () => {
              if (num.current)
                num.current.textContent = `${String(Math.round(obj.v)).padStart(3, "0")}%`;
              el.style.setProperty("--p", String(obj.v / 100));
            },
          },
          0.1,
        )
        .to(
          q(".pre-center, .pre-foot"),
          { autoAlpha: 0, y: -12, duration: 0.4, ease: "power2.in" },
          "+=0.1",
        )
        .to(
          el,
          {
            yPercent: -100,
            duration: 0.85,
            ease: "expo.inOut",
            onStart: () => {
              sessionStorage.setItem("sad-intro", "1");
              done();
            },
          },
          "-=0.15",
        )
        .set(el, { display: "none" });
    }, el);
    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className="preloader" ref={ref} aria-hidden>
      <div className="pre-center">
        <span className="pre-mark">
          <i />
          <i />
          <i />
        </span>
        <span className="pre-name">PT Sistem Aplikasi Digital</span>
      </div>
      <div className="pre-foot">
        <span>Software house · Jakarta, ID</span>
        <span className="pre-num" ref={num}>
          000%
        </span>
      </div>
      <div className="pre-bar">
        <i />
      </div>
    </div>
  );
}
