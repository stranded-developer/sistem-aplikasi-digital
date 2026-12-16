"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let lenis: Lenis | null = null;
    let raf: ((t: number) => void) | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      raf = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    // Smooth scrolling only helps when the browser can paint ~60fps. When it can't
    // (battery saver caps Chrome at 30fps, slow laptops), eased scrolling feels laggy,
    // so fall back to native scrolling, which runs on the compositor thread.
    let probe = 0;
    if (lenis) {
      let frames = 0;
      const t0 = performance.now();
      const count = (t: number) => {
        frames++;
        if (t - t0 < 1500) probe = requestAnimationFrame(count);
        else if ((frames * 1000) / (t - t0) < 48 && lenis) {
          if (raf) gsap.ticker.remove(raf);
          lenis.destroy();
          lenis = null;
          (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
          ScrollTrigger.refresh();
        }
      };
      // Start measuring after the intro so load work doesn't skew the result.
      setTimeout(() => (probe = requestAnimationFrame(count)), 2500);
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      const el = id === "#top" ? document.body : document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.4 });
      else (el as HTMLElement).scrollIntoView();
    };
    document.addEventListener("click", onClick);

    const readyFns: (() => void)[] = [];
    const ctx = gsap.context(() => {
      if (reduce) return;

      // Run inside the context so tweens are reverted with it, and unregister on cleanup
      // (StrictMode mounts twice; a stale `from` tween would otherwise freeze values mid-way).
      const whenReady = (fn: () => void) => {
        if (root.classList.contains("is-ready")) return fn();
        const run = () => ctx.add(fn);
        readyFns.push(run);
        window.addEventListener("site:ready", run, { once: true });
      };

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const lines = el.querySelectorAll(".line-in");
        gsap.set(lines, { yPercent: 110 });
        const play = () => gsap.to(lines, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.08 });
        if (el.closest(".hero")) whenReady(play);
        else ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.set(el, { autoAlpha: 0, y: 20 });
        const hero = !!el.closest(".hero");
        const play = () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", delay: hero ? 0.45 : 0 });
        if (hero) whenReady(play);
        else ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: play });
      });

      gsap.set("[data-reveal]", { autoAlpha: 0, y: 30 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 }),
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const obj = { v: 0 };
        whenReady(() =>
          gsap.to(obj, {
            v: end,
            duration: 1.6,
            delay: 0.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(obj.v)}${suffix}`;
            },
          }),
        );
      });

      gsap.to(".hero-inner", {
        yPercent: -10,
        autoAlpha: 0.3,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      gsap.from(".footer-word span", {
        yPercent: 60,
        ease: "none",
        scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true },
      });

      gsap.from(".pay-flow i", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.inOut",
        scrollTrigger: { trigger: ".pay-flow", start: "top 88%", once: true },
      });
    });

    // Nav: hide on the way down, return on the way up.
    const nav = document.querySelector<HTMLElement>("[data-nav]");
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        nav?.classList.toggle("nav-hidden", y > lastY && y > 300);
        nav?.classList.toggle("nav-solid", y > 80);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Pause CSS marquees while off screen.
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => e.target.classList.toggle("is-paused", !e.isIntersecting)),
    );
    document.querySelectorAll("[data-marquee]").forEach((m) => io.observe(m));

    const magnets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups = magnets.map((m) => {
      const xTo = gsap.quickTo(m, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(m, "y", { duration: 0.5, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = m.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      m.addEventListener("pointermove", move);
      m.addEventListener("pointerleave", leave);
      return () => {
        m.removeEventListener("pointermove", move);
        m.removeEventListener("pointerleave", leave);
      };
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // Layout shifts after mount (showcase switches to its desktop stage, FitText sizes the
    // footer) would leave trigger positions stale: refresh when the page height changes.
    let lastH = document.body.scrollHeight;
    let refreshT: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      clearTimeout(refreshT);
      refreshT = setTimeout(() => ScrollTrigger.refresh(), 120);
    });
    ro.observe(document.body);

    return () => {
      readyFns.forEach((f) => window.removeEventListener("site:ready", f));
      ctx.revert();
      ro.disconnect();
      clearTimeout(refreshT);
      io.disconnect();
      cleanups.forEach((c) => c());
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      if (raf) gsap.ticker.remove(raf);
      cancelAnimationFrame(probe);
      lenis?.destroy();
    };
  }, []);

  return null;
}
