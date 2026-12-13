"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";
import Magnetic from "@/components/motion/Magnetic";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import PageHero from "@/components/ui/PageHero";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const ELIGIBILITY = [
  "Complete 90% of live sessions",
  "Submit all required assignments",
  "Build and ship the capstone project",
  "Peer feedback round"
];

const STATS = [
  { value: 2400, suffix: "+", label: "Certificates issued" },
  { value: 94, suffix: "%", label: "Completion rate" },
  { value: 120, suffix: "+", label: "Hiring partners" }
];

export default function CertificationPage() {
  const root = useRef(null);
  useReveal(root);

  // Requirements tick off one by one as you scroll; the meter fills in step (scrubbed, reversible).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const items = q("[data-req]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: q("[data-reqs]")[0], start: "top 75%", end: "bottom 50%", scrub: 0.6 }
        });
        tl.fromTo(q("[data-meter]"), { scaleX: 0 }, { scaleX: 1, ease: "none", duration: items.length }, 0);
        items.forEach((item, i) => {
          tl.fromTo(item, { x: -30, autoAlpha: 0.25 }, { x: 0, autoAlpha: 1, duration: 0.6 }, i);
          tl.fromTo(item.querySelector("[data-tick]"), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.4 }, i + 0.3);
        });
        gsap.fromTo(
          q("[data-cert]"),
          { rotateX: 18, rotateY: -14, y: 40 },
          {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: q("[data-cert-stage]")[0], start: "top 85%", end: "center 50%", scrub: 0.8 }
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <main className="overflow-x-clip">
      <PageHero
        eyebrow="Certification"
        title={
          <>
            Credentials that <span className="text-brand">prove what you can do.</span>
          </>
        }
        description="Earned by completing a live cohort, projects and a capstone."
      />

      <div ref={root}>
        <section className="section-y">
          <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div data-cert-stage className="relative [perspective:1400px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 rounded-full blur-3xl"
                style={{ background: "radial-gradient(closest-side, var(--brand-glow), transparent)" }}
              />
              <div data-cert className="relative">
                <TiltCard max={6} className="glass-strong sheen edge-glow relative overflow-hidden rounded-[32px] p-7 md:p-10">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-8 opacity-10">
                    <FcMark height={220} />
                  </div>
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <BadgeCheck aria-hidden="true" size={24} />
                  </span>
                  <p className="relative mt-10 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-subtle">Certificate of Completion</p>
                  <h2 className="relative mt-2 font-display text-4xl font-bold text-ink md:text-5xl">Flux Campus</h2>
                  <p className="relative mt-3 max-w-sm text-muted">Awarded to learners who complete the cohort and capstone.</p>
                  <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-line pt-5">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--success)]">
                      <span aria-hidden="true">✦</span>
                      Verified credential
                    </span>
                    <span className="font-mono text-xs text-subtle">FLUX-CAMPUS</span>
                  </div>
                </TiltCard>
                <div className="glass relative mx-auto -mt-6 w-[88%] overflow-hidden rounded-[24px] p-2 md:-mt-10" data-anim="fade-up">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
                    <Image
                      src="/images/homepage/homepage-certificate.png"
                      alt="Flux Campus certificate of completion"
                      fill
                      sizes="(max-width: 1024px) 90vw, 560px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div data-reqs>
              <h2 className="font-display text-4xl font-bold text-ink" data-anim="words">
                Eligibility
              </h2>
              <p className="mt-3 text-muted" data-anim="fade-up">
                Meet all four requirements to earn your certificate.
              </p>
              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-brand-soft" aria-hidden="true">
                <div data-meter className="h-full origin-left rounded-full bg-brand" />
              </div>
              <ul className="mt-6 space-y-3">
                {ELIGIBILITY.map((item, i) => (
                  <li key={item} data-req className="glass flex items-center gap-4 rounded-2xl px-5 py-4">
                    <span data-tick className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check aria-hidden="true" size={15} strokeWidth={3} />
                    </span>
                    <span className="font-medium text-ink">{item}</span>
                    <span className="ml-auto font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8" data-anim="fade-up">
                <Magnetic className="w-full sm:w-auto">
                  <Link href="/courses" className="btn btn-primary w-full sm:w-auto">
                    Start a course
                    <span className="btn-orb">
                      <ArrowRight aria-hidden="true" size={15} />
                    </span>
                  </Link>
                </Magnetic>
                <p className="mt-3 text-sm text-subtle">
                  Next cohort starts in <span className="font-semibold text-brand">3 weeks</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16 md:pb-24" aria-label="Certification in numbers">
          <dl className="container-x grid grid-cols-1 gap-4 sm:grid-cols-3" data-anim="stagger">
            {STATS.map((stat, i) => (
              <div key={stat.label} className={`rounded-[28px] p-8 text-center ${i === 1 ? "bg-brand text-white" : "glass-strong"}`}>
                <dd
                  className={`font-display text-5xl font-bold tabular-nums ${i === 1 ? "text-white" : "text-ink"}`}
                  data-anim="count"
                  data-value={stat.value}
                  data-suffix={stat.suffix}
                >
                  {stat.value.toLocaleString("en-US")}
                  {stat.suffix}
                </dd>
                <dt className={`mt-2 text-sm ${i === 1 ? "text-white/80" : "text-muted"}`}>{stat.label}</dt>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
