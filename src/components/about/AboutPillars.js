"use client";

import { useRef } from "react";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import { pillars } from "@/data/aboutData";

export function AboutPillars() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section ref={root} className="py-10 md:py-16" aria-label="Mission, vision and values">
      <ul className="container-x grid grid-cols-1 gap-6 md:grid-cols-3" data-anim="stagger">
        {pillars.map((pillar, i) => {
          const Icon = pillar.icon;
          const featured = i === 1;
          return (
            <li key={pillar.title}>
              <TiltCard
                className={`relative h-full overflow-hidden rounded-[30px] p-8 md:p-10 ${
                  featured ? "bg-brand text-white shadow-[0_40px_80px_-40px_var(--brand-glow)]" : "glass sheen"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-6 -top-6 ${featured ? "text-white/10" : "text-brand/10"}`}
                >
                  <Icon size={150} strokeWidth={1} />
                </span>
                <span
                  className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${
                    featured ? "bg-white/15 text-white" : "bg-brand-soft text-brand"
                  }`}
                >
                  <Icon aria-hidden="true" size={22} />
                </span>
                <h3 className={`relative mt-14 font-display text-3xl font-bold ${featured ? "text-white" : "text-ink"}`}>{pillar.title}</h3>
                <p className={`relative mt-3 leading-relaxed ${featured ? "text-white/85" : "text-muted"}`}>{pillar.description}</p>
              </TiltCard>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
