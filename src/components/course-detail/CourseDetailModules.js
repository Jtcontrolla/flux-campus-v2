"use client";

import { useRef } from "react";
import { useReveal } from "@/components/motion/useReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { getCourseDetailContent } from "@/lib/courseDetail";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export default function CourseDetailModules({ course }) {
  const root = useRef(null);
  useReveal(root);
  const { modules } = getCourseDetailContent(course);

  // Desktop: modules stack like a deck; each card recedes as the next one slides over it (scrubbed).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const q = gsap.utils.selector(root);
        const cards = q("[data-module]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: next, start: "top 85%", end: "top 30%", scrub: true }
          });
          tl.to(card.firstElementChild, { scale: 0.92, ease: "none" }, 0).to(
            card.querySelector("[data-shade]"),
            { opacity: 0.55, ease: "none" },
            0
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [modules.length] }
  );

  if (!modules.length) return <div id="modules" className="scroll-mt-44" />;

  return (
    <section ref={root} id="modules" className="section-y scroll-mt-44">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-44 lg:self-start">
          <SectionHeader
            eyebrow="Curriculum"
            title={`${modules.length} modules, built to ship`}
            description="Every module pairs live teaching with a hands-on build, so you learn by making real things."
          />
        </div>

        <ol className="space-y-6">
          {modules.map((module, index) => (
            <li
              key={module.number}
              data-module
              className="lg:sticky"
              style={{ top: `calc(11rem + ${index * 14}px)` }}
            >
              <article
                className={`relative origin-top overflow-hidden rounded-[28px] p-7 md:p-9 ${
                  index % 3 === 2 ? "bg-brand text-white" : "border border-line bg-surface shadow-[0_24px_60px_-40px_var(--brand-glow)]"
                }`}
              >
                <span aria-hidden="true" data-shade className="pointer-events-none absolute inset-0 z-10 bg-bg opacity-0" />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-2 -top-8 font-display text-[8rem] font-extrabold leading-none ${
                    index % 3 === 2 ? "text-white/10" : "text-ink/[0.05]"
                  }`}
                >
                  {module.number}
                </span>
                <span
                  className={`relative font-mono text-xs uppercase tracking-[0.18em] ${
                    index % 3 === 2 ? "text-white/70" : "text-brand"
                  }`}
                >
                  Module {module.number}
                </span>
                <h3 className={`relative mt-3 font-display text-2xl font-bold ${index % 3 === 2 ? "text-white" : "text-ink"}`}>
                  {module.title}
                </h3>
                {module.topics?.length ? (
                  <ul className="relative mt-5 grid gap-2 sm:grid-cols-2">
                    {module.topics.map((topic) => (
                      <li
                        key={topic}
                        className={`flex items-start gap-2.5 text-sm ${index % 3 === 2 ? "text-white/85" : "text-muted"}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full ${index % 3 === 2 ? "bg-white" : "bg-brand"}`}
                        />
                        {topic}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={`relative mt-3 leading-relaxed ${index % 3 === 2 ? "text-white/85" : "text-muted"}`}>
                    {module.description}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
