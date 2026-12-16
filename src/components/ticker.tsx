"use client";

import { useEffect, useState } from "react";

/** Vertical word rotator. One transform per step; no layout work. */
export function Ticker({ items, interval = 1800 }: { items: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => n + 1), interval);
    return () => clearInterval(id);
  }, [interval]);

  const list = [...items, items[0]];
  const idx = i % list.length;
  return (
    <span className="ticker" aria-live="polite">
      <span
        className="ticker-track"
        style={{ transform: `translateY(${-idx * 1.15}em)`, transition: idx === 0 ? "none" : undefined }}
        onTransitionEnd={() => {
          if (idx === list.length - 1) setI(0);
        }}
      >
        {list.map((w, n) => (
          <span key={n} aria-hidden={n !== idx}>
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}
