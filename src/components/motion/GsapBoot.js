"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/gsap";

// Marks GSAP as active (lifts the hero pre-hide) and keeps ScrollTrigger
// measurements fresh after route changes, font loading and late images.
export default function GsapBoot() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("gsap-on");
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
