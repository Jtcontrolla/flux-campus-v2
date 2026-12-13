"use client";

import { useRef } from "react";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

const STORY = [
  "We watched too many ambitious learners burn out on pre-recorded video courses. No interaction. No accountability. No real outcomes. So we built the opposite: a digital classroom that feels alive with live tutors, real cohorts, and communities that show up for each other.",
  "Today, Flux Campus runs live cohorts across AI, design, development, marketing, cybersecurity and more; onboarding every student manually so no one is left behind."
];

export function AboutStory() {
  const root = useRef(null);
  useReveal(root);

  // Words light up one by one as the story scrolls past (scrubbed, so it reverses on the way up).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const split = SplitText.create(q("[data-story]"), { type: "words", wordsClass: "story-word" });
        gsap.fromTo(
          split.words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: q("[data-story-wrap]")[0], start: "top 75%", end: "bottom 45%", scrub: true }
          }
        );
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-y">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7" data-story-wrap>
          <p className="eyebrow" data-anim="fade-up">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            Our story
          </p>
          <h2 className="sr-only">Our story</h2>
          {STORY.map((p) => (
            <p key={p.slice(0, 20)} data-story className="mt-8 font-display text-2xl font-medium leading-snug text-ink md:text-[2rem]">
              {p}
            </p>
          ))}
        </div>

        <figure className="lg:sticky lg:top-32 lg:col-span-5" data-anim="rotate-in">
          <div className="glass-strong sheen edge-glow relative overflow-hidden rounded-[32px] p-8 md:p-12">
            <span aria-hidden="true" className="absolute -left-2 -top-10 font-display text-[11rem] font-black leading-none text-brand/15">
              &ldquo;
            </span>
            <blockquote className="relative font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
              &quot;We don&apos;t sell videos. We run <span className="text-brand">classrooms</span>.&quot;
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
              <span className="h-px w-10 bg-brand" />
              Flux Campus
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
