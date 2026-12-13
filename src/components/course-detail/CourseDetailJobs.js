"use client";

import { useRef } from "react";
import { Briefcase } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { getCourseDetailContent } from "@/lib/courseDetail";

export default function CourseDetailJobs({ course }) {
  const root = useRef(null);
  useReveal(root);
  const { jobs } = getCourseDetailContent(course);

  if (!jobs.length) return <div id="careers" className="scroll-mt-44" />;

  return (
    <section ref={root} id="careers" className="section-y scroll-mt-44">
      <div className="container-x">
        <SectionHeader
          eyebrow="Career outcomes"
          title="Jobs you'll be ready for"
          description="This cohort is designed around real roles. Here's where graduates take their new skills."
        />
        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4" data-anim="stagger">
          {jobs.map((job, i) => (
            <li key={job}>
              <TiltCard className={`h-full rounded-[24px] p-6 ${i === 0 ? "bg-brand text-white" : "glass"}`}>
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                    i === 0 ? "bg-white/15 text-white" : "bg-brand-soft text-brand"
                  }`}
                >
                  <Briefcase aria-hidden="true" size={19} />
                </span>
                <p className={`mt-8 font-display text-lg font-semibold leading-snug ${i === 0 ? "text-white" : "text-ink"}`}>{job}</p>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
