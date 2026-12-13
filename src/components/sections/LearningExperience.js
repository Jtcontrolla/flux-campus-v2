"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, FolderKanban, MessageCircle, UserPlus, Video } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const STEPS = [
  { number: "01", title: "Choose your course", description: "Browse live cohorts in AI, design, dev and more.", icon: BookOpen },
  { number: "02", title: "Book / enroll", description: "Tap enroll — we'll redirect you to WhatsApp.", icon: UserPlus },
  { number: "03", title: "Admin onboarding", description: "Our team manually onboards every student.", icon: Video },
  { number: "04", title: "Join live classes", description: "Show up, learn live, ask questions in real time.", icon: MessageCircle },
  { number: "05", title: "Build projects", description: "Apply skills with hands-on, portfolio-ready builds.", icon: FolderKanban },
  { number: "06", title: "Get certified", description: "Earn a Flux Campus certificate and career opportunities.", icon: Award }
];

export default function LearningExperience() {
  const root = useRef(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const list = q("[data-steps]")[0];
        // Progress rail fills with scroll, both directions.
        gsap.fromTo(
          q("[data-rail-fill]"),
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.5 } }
        );
        // Each step activates as it crosses the reading line, and deactivates
        // when scrolled back above it.
        q("[data-step]").forEach((step) => {
          const dot = step.querySelector("[data-step-dot]");
          const card = step.querySelector("[data-step-card]");
          step.classList.remove("is-active");
          gsap
            .timeline({
              scrollTrigger: {
                trigger: step,
                start: "top 62%",
                toggleActions: "play none none reverse",
                onEnter: () => step.classList.add("is-active"),
                onLeaveBack: () => step.classList.remove("is-active")
              }
            })
            .fromTo(dot, { scale: 0.7 }, { scale: 1, duration: 0.5, ease: "back.out(2)" })
            .fromTo(card, { x: 40, autoAlpha: 0.25, rotateY: -10 }, { x: 0, autoAlpha: 1, rotateY: 0, duration: 0.7 }, 0);
          // Big step number scrubs past for a parallax depth cue.
          gsap.fromTo(
            step.querySelector("[data-step-num]"),
            { yPercent: 40 },
            { yPercent: -40, ease: "none", scrollTrigger: { trigger: step, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
        return () => q("[data-step]").forEach((step) => step.classList.add("is-active"));
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-y relative overflow-x-clip">
      <div className="container-x grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow" data-anim="fade-up">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            The Learning Experience
          </p>
          <h2 className="mt-5 font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl" data-anim="lines">
            How learning at <span className="text-brand">Flux Campus</span> works
          </h2>
          <div className="glass sheen mt-10 hidden rounded-3xl p-6 lg:block" data-anim="fade-up" data-delay="0.15">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">Ready for step 01?</p>
            <Link href="/courses" className="btn btn-primary mt-4">
              Choose your course
              <span className="btn-orb">
                <ArrowRight aria-hidden="true" size={15} />
              </span>
            </Link>
          </div>
        </div>

        <ol data-steps className="relative [perspective:1200px]">
          <span aria-hidden="true" className="absolute bottom-6 left-[23px] top-6 w-[2px] rounded-full bg-line" />
          <span
            aria-hidden="true"
            data-rail-fill
            className="absolute bottom-6 left-[23px] top-6 w-[2px] origin-top rounded-full bg-brand"
          />
          {STEPS.map((step) => (
            <li key={step.number} data-step className="is-active group relative grid grid-cols-[48px_1fr] gap-5 pb-6 last:pb-0 md:gap-7">
              <span
                data-step-dot
                className="relative z-10 mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-[var(--surface)] text-subtle shadow-[0_0_0_6px_var(--bg)] transition-colors duration-500 group-[.is-active]:border-brand group-[.is-active]:bg-brand group-[.is-active]:text-white"
              >
                <step.icon aria-hidden="true" size={19} />
              </span>
              <div data-step-card className="glass sheen relative overflow-hidden rounded-[26px] p-6 md:p-8">
                <span
                  data-step-num
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-extrabold leading-none text-ink/[0.05]"
                >
                  {step.number}
                </span>
                <p className="relative font-mono text-xs font-medium tracking-[0.14em] text-brand">STEP {step.number}</p>
                <h3 className="relative mt-2 font-display text-2xl font-bold text-ink">{step.title}</h3>
                <p className="relative mt-2 max-w-md text-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
