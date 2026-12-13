"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { getCourseDetailContent } from "@/lib/courseDetail";

export default function CourseDetailSkills({ course }) {
  const root = useRef(null);
  useReveal(root);
  const { skills } = getCourseDetailContent(course);

  return (
    <section ref={root} id="overview" className="section-y scroll-mt-44">
      <div className="container-x">
        <SectionHeader eyebrow="What you'll learn" title="Skills you'll walk away with" />
        <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-4" data-anim="stagger">
          {skills.map((skill) => (
            <li
              key={skill}
              className="glass group flex items-center gap-4 rounded-full px-5 py-4 transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_var(--brand-glow)] md:px-6"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:rotate-[360deg]">
                <Check aria-hidden="true" size={15} strokeWidth={3} />
              </span>
              <span className="font-medium leading-snug text-ink">{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
