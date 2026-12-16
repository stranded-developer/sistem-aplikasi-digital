"use client";

import { useEffect, useRef } from "react";

/** Sizes a single line of text so it exactly fills its container's width. */
export function FitText({ children, className }: { children: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const b = box.current!;
    const t = text.current!;
    const fit = () => {
      t.style.fontSize = "100px";
      const ratio = b.clientWidth / t.scrollWidth;
      t.style.fontSize = `${100 * ratio * 0.995}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    const refit = () => document.fonts?.ready.then(fit);
    window.addEventListener("sad:font", refit);
    return () => {
      ro.disconnect();
      window.removeEventListener("sad:font", refit);
    };
  }, []);

  return (
    <div ref={box} className={className}>
      <span ref={text} style={{ whiteSpace: "nowrap", display: "inline-block" }}>
        {children}
      </span>
    </div>
  );
}
