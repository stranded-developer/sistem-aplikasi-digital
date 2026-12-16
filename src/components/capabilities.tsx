"use client";

import { useEffect, useRef, useState } from "react";

const CAPS = [
  { key: "erp", label: "ERP & POS", note: "Stok, kasir, HPP, laporan" },
  { key: "tenant", label: "Multi-tenant SaaS", note: "Satu platform, ratusan klien" },
  { key: "pay", label: "Payment Gateway", note: "QRIS · VA · e-wallet · Stripe" },
  { key: "ai", label: "AI Agents", note: "Chatbot, RAG, otomasi" },
] as const;

const STEP = 2800;

function Glyph({ kind }: { kind: (typeof CAPS)[number]["key"] }) {
  if (kind === "erp")
    return (
      <span className="g g-erp" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </span>
    );
  if (kind === "tenant")
    return (
      <span className="g g-tenant" aria-hidden>
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </span>
    );
  if (kind === "pay")
    return (
      <span className="g g-pay" aria-hidden>
        {[1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1].map((on, i) => (
          <i key={i} className={on ? "on" : ""} />
        ))}
        <b />
      </span>
    );
  return (
    <span className="g g-ai" aria-hidden>
      <i />
      <i />
      <i />
    </span>
  );
}

/**
 * Hero capability index: four grid-aligned cells that auto-advance like a tab list.
 * The active cell fills its progress line and runs a small CSS diagram; hovering takes over.
 * Grid-based, so the composition is the same on every screen size.
 */
export function Capabilities() {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState<number | null>(null);
  const ref = useRef<HTMLUListElement>(null);
  const visible = useRef(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(ref.current!);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    const id = setInterval(() => {
      if (visible.current) setActive((a) => (a + 1) % CAPS.length);
    }, STEP);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, []);

  const current = hold ?? active;

  return (
    <ul
      ref={ref}
      className={`caps ${hold !== null ? "is-held" : ""}`}
      style={{ "--step": `${STEP}ms` } as React.CSSProperties}
      onPointerLeave={() => setHold(null)}
    >
      {CAPS.map((c, i) => (
        <li
          key={c.key}
          className={`cap ${i === current ? "is-on" : ""}`}
          onPointerEnter={() => setHold(i)}
          data-hot
        >
          <span className="cap-top">
            <span className="cap-n">{String(i + 1).padStart(2, "0")}</span>
            <Glyph kind={c.key} />
          </span>
          <span className="cap-label">{c.label}</span>
          <span className="cap-note">{c.note}</span>
          <span className="cap-bar" aria-hidden>
            {i === current && <i key={`${current}-${hold ?? "auto"}`} />}
          </span>
        </li>
      ))}
    </ul>
  );
}
