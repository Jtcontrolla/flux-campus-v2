"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { STUDENT_WORK_ITEMS } from "@/lib/liveImages";

// Final resting angle / lift for each card in the arc (5 items).
const ARC = [
  { r: -14, y: 70 },
  { r: -7, y: 18 },
  { r: 0, y: 0 },
  { r: 7, y: 18 },
  { r: 14, y: 70 }
];

export default function StudentWork() {
  const root = useRef(null);
  useReveal(root);

  // Desktop: cards start stacked in the centre and fan out into an arc as the
  // section scrolls in (scrubbed → collapses again when scrolling back up).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
        const q = gsap.utils.selector(root);
        const cards = q("[data-fan-card]");
        const mid = (cards.length - 1) / 2;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q("[data-fan]")[0], start: "top 85%", end: "center 55%", scrub: 0.8 }
        });
        cards.forEach((card, i) => {
          tl.fromTo(
            card,
            { xPercent: (mid - i) * 100, y: 120, rotate: (i - mid) * 3, scale: 0.85 },
            { xPercent: 0, y: ARC[i]?.y ?? 0, rotate: ARC[i]?.r ?? 0, scale: 1, ease: "none" },
            0
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-y relative overflow-hidden">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow" data-anim="fade-up">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            Student work
          </p>
          <h2 className="mt-5 font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl" data-anim="chars">
            What our students <span className="text-brand">ship</span>
          </h2>
          <p className="mt-4 text-lg text-muted" data-anim="fade-up" data-delay="0.1">
            Real work from real cohorts.
          </p>
        </div>

        <ul
          data-fan
          className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 md:mx-0 md:mt-20 md:justify-center md:gap-0 md:overflow-visible md:px-0 md:pb-24"
        >
          {STUDENT_WORK_ITEMS.map((project, i) => (
            <li
              key={project.label}
              data-fan-card
              className="w-[62vw] max-w-[260px] shrink-0 snap-center md:-mx-3 md:w-[22%] md:max-w-none"
              style={{ zIndex: i === 2 ? 5 : 5 - Math.abs(i - 2) }}
            >
              <Link
                href="/student-projects"
                className="group glass-strong block rounded-[26px] p-2 transition-transform duration-500 hover:-translate-y-3"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[20px]">
                  <Image
                    src={project.image}
                    alt={`${project.label} student projects`}
                    fill
                    sizes="(max-width: 768px) 62vw, 260px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <h3 className="font-display text-xl font-bold">{project.label}</h3>
                    <p className="text-sm text-white/80">{project.count}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex justify-center" data-anim="fade-up">
          <Link href="/student-projects" className="btn btn-ink">
            View Student Projects
            <span className="btn-orb">
              <ArrowRight aria-hidden="true" size={15} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
