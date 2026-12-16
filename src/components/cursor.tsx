"use client";

import { useEffect, useRef } from "react";

/**
 * Small signal-orange dot that replaces the system cursor on fine pointers.
 * It is pinned 1:1 to the pointer (no easing), written at most once per frame,
 * so it never trails behind the hand.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = dot.current!;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100,
      y = -100,
      raf = 0;
    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (el.classList.contains("is-out")) el.classList.remove("is-out");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    // Hover state only changes when the pointer crosses an element boundary.
    const over = (e: PointerEvent) => {
      const hot = (e.target as HTMLElement).closest?.("a, button, [data-hot]");
      el.classList.toggle("is-hot", !!hot);
    };
    const out = () => el.classList.add("is-out");
    const back = () => el.classList.remove("is-out");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", out);
    document.documentElement.addEventListener("pointerenter", back);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", out);
      document.documentElement.removeEventListener("pointerenter", back);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div className="cursor is-out" ref={dot} aria-hidden>
      <i />
    </div>
  );
}
