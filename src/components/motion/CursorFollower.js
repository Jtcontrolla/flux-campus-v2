"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// Trailing ring + dot that follow the pointer. The native cursor is kept.
// Fine pointers only; nothing renders for touch or reduced motion.
const INTERACTIVE = "a, button, [role='button'], input, select, textarea, label, summary";
const CARD = "[data-anim='cards'] > *, [data-course], [data-post], [data-job], [data-project]";

export default function CursorFollower() {
  const ring = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = ring.current;
    const d = dot.current;
    if (!fine || reduced || !r || !d) return;

    gsap.set([r, d], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3.out" });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power2.out" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power2.out" });

    let mode = "";
    let shown = false;
    const setMode = (next) => {
      if (next === mode) return;
      mode = next;
      r.dataset.mode = next;
      const size = next === "link" ? 64 : next === "card" ? 92 : 36;
      gsap.to(r, { width: size, height: size, duration: 0.45, ease: "power3.out" });
      gsap.to(d, { scale: next ? 0 : 1, duration: 0.3 });
    };

    const onMove = (e) => {
      if (!shown) {
        gsap.set([r, d], { x: e.clientX, y: e.clientY });
        gsap.to([r, d], { autoAlpha: 1, duration: 0.3 });
        shown = true;
      }
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      const t = e.target instanceof Element ? e.target : null;
      setMode(t?.closest(INTERACTIVE) ? "link" : t?.closest(CARD) ? "card" : "");
    };
    const onDown = () => gsap.to(r, { scale: 0.75, duration: 0.15 });
    const onUp = () => gsap.to(r, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" });
    const onLeave = () => {
      gsap.to([r, d], { autoAlpha: 0, duration: 0.3 });
      shown = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([r, d]);
    };
  }, []);

  return (
    <>
      <div ref={ring} aria-hidden="true" className="cursor-ring" />
      <div ref={dot} aria-hidden="true" className="cursor-dot" />
    </>
  );
}
