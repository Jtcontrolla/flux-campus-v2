"use client";

import { useRef } from "react";
import { Award, Calendar } from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";
import { useReveal } from "@/components/motion/useReveal";
import { getCourseDetailContent } from "@/lib/courseDetail";

export default function CourseDetailMentor({ course }) {
  const root = useRef(null);
  useReveal(root);
  const { mentor } = getCourseDetailContent(course);

  return (
    <section ref={root} id="mentors" className="section-y scroll-mt-44">
      <div className="container-x">
        <p className="eyebrow" data-anim="fade-up">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
          Your instructor
        </p>
        <article
          className="glass-strong edge-glow relative mt-6 flex flex-col gap-8 overflow-hidden rounded-[32px] p-7 sm:flex-row sm:items-start md:p-10"
          data-anim="scale"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-10 opacity-[0.05]">
            <FcMark height={260} />
          </div>
          <div className="relative shrink-0">
            <span aria-hidden="true" className="absolute inset-0 animate-spin-slow rounded-[28px] border border-dashed border-brand/40" />
            <div
              className="relative m-2 flex h-24 w-24 items-center justify-center rounded-[22px] bg-brand font-display text-2xl font-bold text-white sm:h-28 sm:w-28"
              aria-hidden="true"
            >
              {mentor.initials}
            </div>
          </div>
          <div className="relative min-w-0 flex-1">
            <h3 className="font-display text-2xl font-bold text-ink md:text-3xl">{mentor.name}</h3>
            <p className="mt-1 font-medium text-brand">{mentor.role}</p>
            <p className="mt-5 max-w-3xl leading-relaxed text-muted">{mentor.bio}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-ink">
              <span className="glass-soft inline-flex items-center gap-2 rounded-full px-4 py-2">
                <Calendar aria-hidden="true" size={16} className="text-brand" />
                Live weekly sessions
              </span>
              <span className="glass-soft inline-flex items-center gap-2 rounded-full px-4 py-2">
                <Award aria-hidden="true" size={16} className="text-brand" />
                Verified certificate
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
