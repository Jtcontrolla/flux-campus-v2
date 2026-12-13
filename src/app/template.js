"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Lightweight route transition: the incoming page eases up while the
// navigation itself is never delayed.
export default function Template({ children }) {
  const ref = useRef(null);
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(ref.current, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "transform,opacity,visibility" });
    },
    { scope: ref }
  );
  return <div ref={ref}>{children}</div>;
}
