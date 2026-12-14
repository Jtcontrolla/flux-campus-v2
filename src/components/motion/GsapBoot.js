"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

// Marks GSAP as active (lifts the hero pre-hide) and keeps ScrollTrigger
// measurements fresh after route changes, font loading and late images.
export default function GsapBoot() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("gsap-on");
  }, []);

  // Site-wide magnetic buttons: every .btn leans toward the cursor and springs
  // back on leave. Buttons already inside <Magnetic> are left to it.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = null;
    // GSAP owns the transform of these buttons, so it also does the hover
    // lift (y - 3px) and the press squish (CSS translate/scale would be reset).
    const release = (el) => gsap.to(el, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "elastic.out(1, 0.45)" });
    const onMove = (e) => {
      const btn = e.target instanceof Element ? e.target.closest(".btn") : null;
      if (active && active !== btn) {
        release(active);
        active = null;
      }
      if (btn) {
        const b = btn.getBoundingClientRect();
        btn.style.setProperty("--bx", `${e.clientX - b.left}px`);
        btn.style.setProperty("--by", `${e.clientY - b.top}px`);
      }
      if (!btn || btn.closest("[data-magnetic]") || btn.disabled) return;
      active = btn;
      const r = btn.getBoundingClientRect();

      gsap.to(btn, {
        x: (e.clientX - (r.left + r.width / 2)) * 0.18,
        y: (e.clientY - (r.top + r.height / 2)) * 0.28 - 3,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto"
      });
    };
    const onLeave = () => {
      if (active) release(active);
      active = null;
    };
    const onDown = (e) => {
      const btn = e.target instanceof Element ? e.target.closest(".btn") : null;
      if (btn && !btn.closest("[data-magnetic]") && !btn.disabled) gsap.to(btn, { scale: 0.95, duration: 0.15, ease: "power2.out" });
    };
    const onUp = () => {
      if (active) gsap.to(active, { scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)" });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    const fonts = document.fonts;
    const onFonts = () => ScrollTrigger.refresh();
    fonts?.ready.then(onFonts);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
