"use client";

import { useRef } from "react";
import { Check, X } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const OLD_WAY = [
  "Lonely video binges",
  "No live tutor interaction",
  "No accountability",
  "Too theoretical, no projects",
  "Endless dropouts"
];

const FLUX_WAY = [
  "Live classes with real tutors",
  "Instant Q&A and feedback",
  "Active peer community",
  "Hands-on, real-world projects",
  "Manual admin onboarding"
];

export default function Problem() {
  const root = useRef(null);
  useReveal(root);

  // Scrubbed comparison: the old way recedes and greys out while the Flux way
  // lifts forward — reversible because it's tied directly to scroll position.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q("[data-compare]")[0], start: "top 80%", end: "center 40%", scrub: 0.8 }
        });
        tl.fromTo(q("[data-old]"), { rotateY: 0, z: 0, filter: "saturate(1)" }, { rotateY: 10, z: -80, filter: "saturate(0.2)", opacity: 0.7, ease: "none" }, 0)
          .fromTo(q("[data-new]"), { y: 80, rotateY: -12, scale: 0.94 }, { y: 0, rotateY: 0, scale: 1, ease: "none" }, 0)
          .from(q("[data-new] li"), { x: 30, autoAlpha: 0, stagger: 0.1, ease: "none" }, 0.1)
          .from(q("[data-strike]"), { scaleX: 0, transformOrigin: "left center", stagger: 0.1, ease: "none" }, 0.2);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-y relative">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow" data-anim="fade-up">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            The problem we solve
          </p>
          <h2 className="mt-5 font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl md:text-7xl" data-anim="words">
            Traditional online courses are <span className="text-brand">broken.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted" data-anim="fade-up" data-delay="0.15">
            Pre-recorded videos. No accountability. No interaction. 3% completion rates. We rebuilt online learning from
            the ground up.
          </p>
        </div>

        <div data-compare className="mt-16 grid gap-5 [perspective:1400px] md:grid-cols-2 md:gap-8">
          <article data-old className="slab rounded-[32px] p-7 md:p-10 [transform-style:preserve-3d]">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">Before</p>
            <h3 className="mt-3 font-display text-2xl font-bold text-ink md:text-3xl">The old way</h3>
            <ul className="mt-8 space-y-3">
              {OLD_WAY.map((item) => (
                <li key={item} className="flex items-center gap-4 rounded-2xl border border-line px-4 py-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--danger)_14%,transparent)] text-danger">
                    <X aria-hidden="true" size={14} strokeWidth={2.6} />
                  </span>
                  <span className="relative text-muted">
                    {item}
                    <span
                      data-strike
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-px w-full bg-[color-mix(in_oklab,var(--danger)_60%,transparent)]"
                    />
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article
            data-new
            className="glass-strong sheen edge-glow relative overflow-hidden rounded-[32px] p-7 md:p-10 [transform-style:preserve-3d]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full"
              style={{ background: "radial-gradient(closest-side, var(--brand-glow), transparent)" }}
            />
            <p className="relative font-mono text-[0.7rem] uppercase tracking-[0.16em] text-brand">After</p>
            <h3 className="relative mt-3 font-display text-2xl font-bold text-ink md:text-3xl">
              The <span className="text-brand">Flux Campus</span> way
            </h3>
            <ul className="relative mt-8 space-y-3">
              {FLUX_WAY.map((item) => (
                <li key={item} className="flex items-center gap-4 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass)] px-4 py-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Check aria-hidden="true" size={14} strokeWidth={3} />
                  </span>
                  <span className="font-medium text-ink">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
