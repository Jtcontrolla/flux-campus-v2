"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Banknote, Clock, Gauge, Play, Radio, Users } from "lucide-react";
import Magnetic from "@/components/motion/Magnetic";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import SocialIcon from "@/components/ui/SocialIcon";
import { getCourseDetailContent } from "@/lib/courseDetail";
import { getLiveCourseImage } from "@/lib/liveImages";
import { whatsappLink } from "@/lib/site";

export default function CourseDetailHero({ course }) {
  const root = useRef(null);
  useReveal(root);
  const detail = getCourseDetailContent(course);
  const image = getLiveCourseImage(course.category, course.slug);
  const enrollHref = whatsappLink();

  const facts = [
    { icon: Clock, label: "Duration", value: course.duration },
    { icon: Banknote, label: "Price", value: detail.price },
    { icon: Gauge, label: "Effort", value: detail.effort },
    { icon: Radio, label: "Format", value: detail.format },
    { icon: Users, label: "Cohort", value: detail.cohortSize }
  ];

  return (
    <section ref={root} className="relative pb-14 pt-32 md:pb-20 md:pt-40">
      <div className="container-x">
        <div data-hero data-anim="fade" data-start="top bottom">
          <Link href="/courses" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-brand">
            <ArrowLeft aria-hidden="true" size={16} />
            All courses
          </Link>
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2" data-hero data-anim="fade-up" data-start="top bottom">
              <span className="rounded-full bg-brand px-3 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-white">
                {course.category}
              </span>
              <span className="glass-soft rounded-full px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink">
                {course.level}
              </span>
              <span className="glass-soft inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse-ring rounded-full bg-[var(--success)]" />
                Live cohort
              </span>
            </div>

            <h1
              className="mt-6 font-display text-[2.5rem] font-bold leading-[1] text-ink sm:text-6xl lg:text-[4.4rem]"
              data-hero
              data-anim="lines"
              data-start="top bottom"
            >
              {course.title}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted" data-hero data-anim="fade-up" data-delay="0.2" data-start="top bottom">
              {detail.longDescription}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" data-hero data-anim="fade-up" data-delay="0.3" data-start="top bottom">
              <Magnetic className="w-full sm:w-auto">
                <a href={enrollHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full sm:w-auto">
                  <SocialIcon id="whatsapp" size={18} />
                  Enroll now
                </a>
              </Magnetic>
              <Link href="/live-sessions" className="btn btn-glass w-full sm:w-auto">
                <Play aria-hidden="true" size={16} className="text-brand" />
                Join a class
                <ArrowRight aria-hidden="true" size={16} className="text-brand" />
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" data-anim="stagger" data-start="top bottom">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass rounded-2xl px-4 py-4">
                  <Icon aria-hidden="true" size={18} className="text-brand" />
                  <dt className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-subtle">{label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:sticky lg:top-28" data-hero data-anim="scale" data-delay="0.2" data-start="top bottom">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-full blur-3xl"
              style={{ background: "radial-gradient(closest-side, var(--brand-glow), transparent)" }}
            />
            <TiltCard as="aside" max={5} className="glass-strong sheen relative overflow-hidden rounded-[30px] p-2.5" aria-label="Enrollment">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
                <Image src={image} alt={course.title} fill priority sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="glass-strong absolute bottom-4 left-4 rounded-full px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink">
                  {course.category}
                </span>
              </div>
              <div className="p-5 md:p-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-subtle">Tuition</p>
                    <p className="mt-1 font-display text-2xl font-bold text-ink">{detail.price}</p>
                  </div>
                  <p className="text-right text-sm text-muted">{course.duration}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Enrollment is handled personally via WhatsApp — no online checkout.
                </p>
                <a href={enrollHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-5 w-full">
                  <SocialIcon id="whatsapp" size={18} />
                  Enroll via WhatsApp
                </a>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
