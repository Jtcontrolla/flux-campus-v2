"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Magnetic from "@/components/motion/Magnetic";
import { useReveal } from "@/components/motion/useReveal";
import { ecosystemItems } from "@/data/aboutData";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export function AboutEcosystem() {
  const root = useRef(null);
  useReveal(root);

  // Cards converge from a spread into a row while scrolling in; the connector line draws across.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q("[data-eco]")[0], start: "top 85%", end: "center 55%", scrub: 0.8 }
        });
        tl.fromTo(q("[data-eco-line]"), { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
        q("[data-eco-card]").forEach((card, i) => {
          tl.fromTo(
            card,
            { y: i % 2 ? 90 : -40, rotate: (i - 1.5) * 6, autoAlpha: 0.2 },
            { y: 0, rotate: 0, autoAlpha: 1, ease: "none" },
            0
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-y overflow-x-clip">
      <div className="container-x">
        <p className="eyebrow" data-anim="fade-up">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
          The Ecosystem
        </p>
        <h2 className="mt-5 max-w-4xl font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl" data-anim="lines">
          Backed by <span className="text-brand">Flux Creative Technologies</span>
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted" data-anim="fade-up" data-delay="0.1">
          Flux Campus is one of several products inside the Flux ecosystem, alongside Flux Labs, Flux Ventures and Flux Studio.
        </p>

        <div data-eco className="relative mt-16">
          <span
            aria-hidden="true"
            data-eco-line
            className="absolute left-0 right-0 top-1/2 hidden h-px origin-left bg-gradient-to-r from-transparent via-brand to-transparent lg:block"
          />
          <ul className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystemItems.map((item) => {
              const Icon = item.icon;
              const isCampus = item.title === "Flux Campus";
              return (
                <li
                  key={item.title}
                  data-eco-card
                  className={`group relative rounded-[26px] p-7 transition-shadow duration-500 ${
                    isCampus
                      ? "bg-brand text-white shadow-[0_40px_80px_-40px_var(--brand-glow)]"
                      : "glass-strong hover:shadow-[0_30px_60px_-36px_var(--brand-glow)]"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-12 ${
                      isCampus ? "bg-white/15 text-white" : "bg-brand-soft text-brand"
                    }`}
                  >
                    <Icon aria-hidden="true" size={20} />
                  </span>
                  <h3 className={`mt-10 font-display text-xl font-bold ${isCampus ? "text-white" : "text-ink"}`}>{item.title}</h3>
                  <p className={`mt-1 text-sm ${isCampus ? "text-white/80" : "text-muted"}`}>{item.description}</p>
                  {isCampus ? (
                    <span className="absolute right-5 top-5 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em]">
                      You are here
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-16 flex justify-center" data-anim="fade-up">
          <Magnetic>
            <Link href="/courses" className="btn btn-primary">
              Explore Our Courses
              <span className="btn-orb">
                <ArrowRight aria-hidden="true" size={15} />
              </span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
