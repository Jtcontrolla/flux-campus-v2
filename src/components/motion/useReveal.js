"use client";

import { cardMotion } from "@/lib/cardMotion";
import { gsap, ScrollTrigger, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

/*
 * Declarative, reversible scroll animations.
 *
 * Mark elements inside `scopeRef` with data-anim="<type>":
 *   fade-up | fade | scale | slide-left | slide-right | mask | clip-x |
 *   lines | words | chars | stagger | cards | parallax | rotate-in | count
 * `cards`: each direct child swipes in by column and slides out on leave
 * (see lib/cardMotion).
 * Optional: data-delay="0.2", data-speed="-80" (parallax px), data-start="top 80%".
 *
 * Every reveal plays on the way down and reverses when the visitor scrolls back
 * above its start point, so it replays on the next pass. Content is never left
 * hidden: with reduced motion nothing is touched, and all tweens are reverted on
 * unmount through the gsap context.
 */

const DEFAULT_START = "top 86%";
const TOGGLE = "play none none reverse";

const FROM = {
  "fade-up": { y: 48, autoAlpha: 0 },
  fade: { autoAlpha: 0 },
  scale: { scale: 0.9, autoAlpha: 0, y: 24 },
  "slide-left": { x: -64, autoAlpha: 0 },
  "slide-right": { x: 64, autoAlpha: 0 },
  "rotate-in": { rotateX: -35, y: 50, autoAlpha: 0, transformPerspective: 900, transformOrigin: "50% 100%" },
  mask: { clipPath: "inset(100% 0% 0% 0% round 24px)", scale: 1.08 },
  "clip-x": { clipPath: "inset(0% 100% 0% 0%)" },
  blur: { autoAlpha: 0, filter: "blur(14px)", y: 20 }
};

function trigger(el, extra = {}) {
  return {
    trigger: el,
    start: el.dataset.start || DEFAULT_START,
    toggleActions: TOGGLE,
    ...extra
  };
}

export function animateElement(el, cleanups = []) {
  const type = el.dataset.anim;

  if (type === "cards") {
    cleanups.push(cardMotion(el.querySelectorAll(":scope > *"), { start: el.dataset.start || "top 92%" }));
    return null;
  }
  const delay = parseFloat(el.dataset.delay || "0");

  if (FROM[type]) {
    const to = {};
    Object.keys(FROM[type]).forEach((key) => {
      if (key === "transformPerspective" || key === "transformOrigin") return;
      to[key] = key === "autoAlpha" || key === "scale" ? 1 : 0;
    });
    if (type === "mask") to.clipPath = "inset(0% 0% 0% 0% round 24px)";
    if (type === "clip-x") to.clipPath = "inset(0% 0% 0% 0%)";
    if (type === "blur") to.filter = "blur(0px)";
    return gsap.fromTo(el, FROM[type], {
      ...to,
      duration: type === "mask" ? 1.3 : 1,
      ease: type === "mask" ? "expo.out" : "power3.out",
      delay,
      scrollTrigger: trigger(el)
    });
  }

  if (type === "stagger") {
    const children = el.querySelectorAll(":scope > *");
    return gsap.from(children, {
      y: 40,
      autoAlpha: 0,
      duration: 0.85,
      stagger: parseFloat(el.dataset.stagger || "0.08"),
      delay,
      scrollTrigger: trigger(el)
    });
  }

  if (type === "lines" || type === "words" || type === "chars") {
    SplitText.create(el, {
      type: type === "chars" ? "words,chars" : type === "words" ? "words" : "lines",
      mask: type === "lines" ? "lines" : undefined,
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        const targets = self[type];
        const vars =
          type === "lines"
            ? { yPercent: 110, duration: 1.05, stagger: 0.09, ease: "expo.out" }
            : type === "words"
              ? { y: "0.6em", autoAlpha: 0, rotate: 4, duration: 0.8, stagger: 0.045 }
              : { yPercent: 60, autoAlpha: 0, duration: 0.6, stagger: 0.018, ease: "back.out(1.6)" };
        return gsap.from(targets, { ...vars, delay, scrollTrigger: trigger(el) });
      }
    });
    return null;
  }

  if (type === "parallax") {
    const speed = parseFloat(el.dataset.speed || "-60");
    return gsap.fromTo(
      el,
      { y: -speed / 2 },
      {
        y: speed / 2,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 }
      }
    );
  }

  if (type === "count") {
    const target = parseFloat(el.dataset.value || el.textContent.replace(/[^\d.]/g, ""));
    if (!Number.isFinite(target)) return null;
    const suffix = el.dataset.suffix || "";
    const prefix = el.dataset.prefix || "";
    const obj = { v: 0 };
    return gsap.to(obj, {
      v: target,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(obj.v).toLocaleString("en-US")}${suffix}`;
      },
      scrollTrigger: trigger(el)
    });
  }

  return null;
}

export function useReveal(scopeRef, { dependencies = [] } = {}) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const nodes = scopeRef.current?.querySelectorAll("[data-anim]") ?? [];
        const cleanups = [];
        nodes.forEach((el) => animateElement(el, cleanups));
        return () => cleanups.forEach((fn) => fn && fn());
      });
      return () => mm.revert();
    },
    { scope: scopeRef, dependencies, revertOnUpdate: true }
  );
}

export function refreshScroll() {
  if (typeof window !== "undefined") ScrollTrigger.refresh();
}
