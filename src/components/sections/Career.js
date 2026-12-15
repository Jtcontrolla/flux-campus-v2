"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";

export default function Career() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section ref={root} className="relative py-10 md:py-16">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[36px]" data-anim="mask">
          <div className="absolute inset-0" data-anim="parallax" data-speed="-70">
            <Image
              src="/images/brand/students-purple-neon.webp"
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="scale-110 object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0717]/90 via-[#0c0717]/60 to-black/20" />
          <div className="relative grid gap-10 p-7 md:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:p-16">
            <div>
              <span className="glass flex h-14 w-14 items-center justify-center rounded-2xl text-white" data-anim="scale">
                <Briefcase aria-hidden="true" size={24} />
              </span>
              <h2 className="mt-8 font-display text-4xl font-bold leading-[1.02] text-white md:text-6xl" data-anim="lines">
                Skills get you opportunities.
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80" data-anim="fade-up" data-delay="0.1">
                Top students get fast-tracked to internships, remote roles and projects inside the Flux ecosystem and
                beyond.
              </p>
            </div>

            <div className="flex flex-col gap-3" data-anim="stagger">
              <Link
                href="/job-opportunity"
                className="group flex items-center justify-between rounded-3xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-xl transition-colors hover:bg-white/20"
              >
                <span>
                  <span className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/60">Global roles</span>
                  <span className="mt-1 block font-display text-xl font-semibold">Explore Opportunities</span>
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#111114] transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight aria-hidden="true" size={18} />
                </span>
              </Link>
              <Link
                href="/flux-jobs"
                className="group flex items-center justify-between rounded-3xl bg-white/10 p-5 text-white ring-1 ring-white/20 backdrop-blur-xl transition-colors hover:bg-white/20"
              >
                <span>
                  <span className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-white/60">Inside Flux</span>
                  <span className="mt-1 block font-display text-xl font-semibold">Flux Jobs</span>
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight aria-hidden="true" size={18} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
