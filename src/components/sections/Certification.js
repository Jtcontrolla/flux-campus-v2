"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export default function Certification() {
  const root = useRef(null);
  useReveal(root);

  // Two-sided card turns from the credential face to the real certificate as you scroll (scrubbed, reversible).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.fromTo(
          q("[data-flip]"),
          { rotateY: 0, rotateX: 8 },
          {
            rotateY: 180,
            rotateX: 0,
            ease: "none",
            scrollTrigger: { trigger: q("[data-flip-stage]")[0], start: "top 70%", end: "bottom 45%", scrub: 0.8 }
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-y relative overflow-x-clip">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-flip-stage className="relative mx-auto w-full max-w-[520px] [perspective:1400px] lg:order-2">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 rounded-full blur-3xl"
            style={{ background: "radial-gradient(closest-side, var(--brand-glow), transparent)" }}
          />
          <div data-flip className="relative aspect-[4/3] [transform-style:preserve-3d]">
            {/* Front: credential face */}
            <div className="glass-strong sheen edge-glow absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] p-7 [backface-visibility:hidden] md:p-9">
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-6 opacity-10">
                <FcMark height={200} />
              </div>
              <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <BadgeCheck aria-hidden="true" size={24} />
              </span>
              <div className="relative">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-subtle">Certificate of completion</p>
                <p className="mt-2 font-display text-3xl font-bold text-ink">Flux Campus</p>
                <p className="mt-2 max-w-sm text-muted">Awarded to ambitious learners who complete a cohort.</p>
                <span className="mt-6 block h-1 w-40 rounded-full bg-brand" />
              </div>
            </div>
            {/* Back: the actual certificate */}
            <div className="absolute inset-0 overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_var(--brand-glow)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <Image
                src="/images/homepage/homepage-certificate.png"
                alt="Flux Campus certificate of completion"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow" data-anim="fade-up">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            Certification
          </p>
          <h2 className="mt-5 font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl" data-anim="lines">
            Credentials that <span className="text-brand">actually mean something.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted" data-anim="fade-up" data-delay="0.1">
            Earn a verifiable Flux Campus certificate by completing your live cohort and capstone project.
          </p>
          <div data-anim="fade-up" data-delay="0.2">
            <Link href="/certification" className="btn btn-glass mt-8">
              Learn More
              <span className="btn-orb">
                <ArrowRight aria-hidden="true" size={15} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
