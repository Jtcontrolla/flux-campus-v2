"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Brain, Code2, Crown, Users } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const COMMUNITY_GROUPS = [
  { title: "Designers", members: "500+ members", icon: Users, rest: { r: -6, x: -10, y: 0 } },
  { title: "Developers", members: "500+ members", icon: Code2, rest: { r: 5, x: 12, y: 26 } },
  { title: "AI Learners", members: "500+ members", icon: Brain, rest: { r: 4, x: -6, y: -8 } },
  { title: "Founders", members: "500+ members", icon: Crown, rest: { r: -5, x: 10, y: 18 } }
];

export default function Community() {
  const root = useRef(null);
  useReveal(root);

  // Cards drift into a loose, tilted cluster as you scroll in (scrubbed).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        q("[data-group]").forEach((el, i) => {
          const { r, x, y } = COMMUNITY_GROUPS[i].rest;
          gsap.fromTo(
            el,
            { rotate: 0, x: 0, y: 90 + i * 30, autoAlpha: 0 },
            {
              rotate: r,
              x,
              y,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: { trigger: q("[data-cluster]")[0], start: "top 90%", end: "center 55%", scrub: 0.8 }
            }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-y relative overflow-x-clip">
      <div className="container-x grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow" data-anim="fade-up">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            Community
          </p>
          <h2 className="mt-5 font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl" data-anim="lines">
            You&apos;re never <span className="text-brand">learning alone.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted" data-anim="fade-up" data-delay="0.1">
            Join thousands of designers, developers, AI builders and founders in active learning communities — on
            Telegram, WhatsApp and beyond.
          </p>
          <div data-anim="fade-up" data-delay="0.2">
            <Link href="/community" className="btn btn-primary mt-8">
              Join Community
              <span className="btn-orb">
                <ArrowRight aria-hidden="true" size={15} />
              </span>
            </Link>
          </div>
        </div>

        <ul data-cluster className="relative grid grid-cols-2 gap-4 p-2 sm:gap-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(closest-side, var(--brand-glow), transparent)" }}
          />
          {COMMUNITY_GROUPS.map((group, i) => (
            <li
              key={group.title}
              data-group
              className={`relative rounded-[28px] p-5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_var(--brand-glow)] sm:p-7 ${
                i === 1 ? "bg-brand text-white" : "glass-strong sheen"
              }`}
            >
              <span
                className={`relative flex h-11 w-11 items-center justify-center rounded-2xl ${
                  i === 1 ? "bg-white/15 text-white" : "bg-brand-soft text-brand"
                }`}
              >
                <group.icon aria-hidden="true" size={20} />
              </span>
              <h3 className={`relative mt-8 font-display text-xl font-bold sm:text-2xl ${i === 1 ? "text-white" : "text-ink"}`}>
                {group.title}
              </h3>
              <p className={`relative mt-1 text-sm ${i === 1 ? "text-white/75" : "text-muted"}`}>{group.members}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
