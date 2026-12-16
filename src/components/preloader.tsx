"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const done = () => {
      root.classList.add("is-ready");
      window.dispatchEvent(new Event("site:ready"));
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem("sad-intro")) {
      ref.current?.remove();
      done();
      return;
    }
    sessionStorage.setItem("sad-intro", "1");
    const obj = { v: 0 };
    const tl = gsap.timeline();
    tl.to(obj, {
      v: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => {
        if (num.current) num.current.textContent = String(Math.round(obj.v)).padStart(3, "0");
      },
    })
      .to(".pre-word span", { yPercent: -100, duration: 0.5, ease: "power3.in", stagger: 0.05 }, "-=0.2")
      .to(ref.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut", onStart: done })
      .set(ref.current, { display: "none" });
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="preloader" ref={ref} aria-hidden>
      <div className="pre-word">
        <span>Sistem</span>
        <span>Aplikasi</span>
        <span>Digital</span>
      </div>
      <span className="pre-num" ref={num}>
        000
      </span>
    </div>
  );
}
