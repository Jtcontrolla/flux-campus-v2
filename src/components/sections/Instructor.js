"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";
import Magnetic from "@/components/motion/Magnetic";
import { useReveal } from "@/components/motion/useReveal";

export default function BecomeInstructor() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section ref={root} className="py-10 md:py-16">
      <div className="container-x">
        <div
          className="glass-strong sheen edge-glow relative flex flex-col gap-8 overflow-hidden rounded-[36px] p-8 md:flex-row md:items-center md:justify-between md:p-12"
          data-anim="scale"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -right-10 opacity-[0.06]" data-anim="parallax" data-speed="-50">
            <FcMark height={300} />
          </div>
          <div className="relative">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
              <GraduationCap aria-hidden="true" size={22} />
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold text-ink md:text-5xl" data-anim="words">
              Teach the next generation.
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted" data-anim="fade-up" data-delay="0.1">
              Are you a senior practitioner? Bring your craft to a live cohort and shape the next generation of digital
              talent.
            </p>
          </div>
          <div className="relative" data-anim="fade-up" data-delay="0.15">
            <Magnetic className="w-full md:w-auto">
              <Link href="/become-instructor" className="btn btn-ink w-full md:w-auto">
                Apply as Instructor
                <span className="btn-orb">
                  <ArrowUpRight aria-hidden="true" size={15} />
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
