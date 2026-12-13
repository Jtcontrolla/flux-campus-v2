"use client";

import { useRef } from "react";
import Image from "next/image";
import { Briefcase, MonitorPlay, UserCheck, Users } from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import SectionHeader from "@/components/ui/SectionHeader";

const ECOSYSTEM_ENTITIES = ["Flux Labs", "Flux Ventures", "Flux Creative", "Flux Studio", "Flux Foundation", "Flux Media"];

const FEATURES = [
  {
    title: "Live Sessions",
    description: "Real-time classes with expert tutors; ask questions, get feedback, learn together.",
    icon: MonitorPlay
  },
  {
    title: "Practical Education",
    description: "Every cohort is built around projects you can add to your portfolio from day one.",
    icon: Briefcase
  },
  {
    title: "Personal Mentorship",
    description: "Get guidance from industry professionals who've built products at scale.",
    icon: UserCheck
  },
  {
    title: "Career Outcomes",
    description: "Graduate with credentials, projects, and a network that opens doors.",
    icon: Users
  }
];

export default function About() {
  const root = useRef(null);
  useReveal(root);
  const [live, ...rest] = FEATURES;

  return (
    <section ref={root} className="relative">
      {/* Ecosystem marquee */}
      <div className="border-y border-line bg-[var(--glass-soft)] py-6 backdrop-blur-md">
        <p className="container-x text-center font-mono text-[0.7rem] uppercase tracking-[0.18em] text-subtle">
          Part of the Flux Technology Ecosystem...
        </p>
        <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="animate-marquee flex w-max items-center gap-14 pr-14 hover:[animation-play-state:paused]">
            {[...ECOSYSTEM_ENTITIES, ...ECOSYSTEM_ENTITIES].map((name, i) => (
              <li
                key={`${name}-${i}`}
                aria-hidden={i >= ECOSYSTEM_ENTITIES.length}
                className="flex items-center gap-3 font-display text-xl font-semibold text-ink/35 transition-colors hover:text-ink md:text-2xl"
              >
                <FcMark height={18} tone="ink" className="opacity-40" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeader
            eyebrow="Why Flux Campus"
            title={
              <>
                A live classroom, <span className="text-brand">reimagined for online</span>
              </>
            }
            description="Flux Campus brings the energy of a real classroom to your screen, live tutors, active cohorts, and a community that keeps you accountable every step of the way."
          />
        </div>

        {/* Bento */}
        <div className="mt-14 grid gap-4 md:grid-cols-12 lg:gap-5">
          <TiltCard
            max={5}
            className="glass sheen overflow-hidden rounded-[32px] md:col-span-6 md:row-span-2"
            data-anim="scale"
          >
            <div className="relative h-64 overflow-hidden md:h-[340px]">
              <Image
                src="/images/fluxBanner.png"
                alt="Flux Campus learners collaborating around a laptop during a live session"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover/tilt:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-transparent opacity-90" />
              <span className="glass-strong absolute left-5 top-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink">
                <span className="h-1.5 w-1.5 animate-pulse-ring rounded-full bg-[#ff4d6d]" /> Live
              </span>
            </div>
            <div className="relative p-7 md:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                <live.icon aria-hidden="true" size={22} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink md:text-3xl">{live.title}</h3>
              <p className="mt-2 max-w-md text-muted">{live.description}</p>
            </div>
          </TiltCard>

          {rest.map((feature, i) => (
            <TiltCard
              key={feature.title}
              max={7}
              className={`overflow-hidden rounded-[28px] p-7 ${
                i === 0
                  ? "glass sheen md:col-span-6"
                  : i === 1
                    ? "slab md:col-span-3"
                    : "bg-brand text-white md:col-span-3"
              }`}
              data-anim="fade-up"
              data-delay={0.08 * (i + 1)}
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                  i === 2 ? "bg-white/15 text-white" : "bg-brand-soft text-brand"
                }`}
              >
                <feature.icon aria-hidden="true" size={20} />
              </span>
              <h3 className={`mt-6 font-display text-xl font-bold ${i === 2 ? "text-white" : "text-ink"}`}>
                {feature.title}
              </h3>
              <p className={`mt-2 text-[0.95rem] leading-relaxed ${i === 2 ? "text-white/80" : "text-muted"}`}>
                {feature.description}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
