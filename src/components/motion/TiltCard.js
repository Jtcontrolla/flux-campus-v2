"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/*
 * Pointer-driven 3D tilt with a moving light spot. Disabled for touch,
 * coarse pointers and reduced motion — the card then behaves as a normal box.
 */
export default function TiltCard({
  as: Tag = "div",
  max = 8,
  lift = 14,
  glare = true,
  className = "",
  children,
  ...props
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!fine || reduced) return;

      gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });
      const z = gsap.quickTo(el, "z", { duration: 0.6, ease: "power3.out" });

      const move = (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * max * 2);
        rx(-(py - 0.5) * max * 2);
        z(lift);
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
      };
      const leave = () => {
        rx(0);
        ry(0);
        z(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={`group/tilt relative will-change-transform ${className}`} {...props}>
      {children}
      {glare ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,0.18), transparent 45%)"
          }}
        />
      ) : null}
    </Tag>
  );
}
