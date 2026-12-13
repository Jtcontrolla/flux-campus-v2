"use client";

import { useRef } from "react";
import { UserRound } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";
import { getCourseDetailContent } from "@/lib/courseDetail";

export default function CourseDetailAudience({ course }) {
  const root = useRef(null);
  useReveal(root);
  const { audience } = getCourseDetailContent(course);

  return (
    <section ref={root} className="py-12 md:py-20">
      <div className="container-x">
        <h2 className="font-display text-4xl font-bold text-ink sm:text-5xl" data-anim="words">
          Who is this for?
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3" data-anim="stagger">
          {audience.map((item, i) => (
            <li
              key={item}
              className="glass flex items-center gap-4 rounded-[24px] px-6 py-6 transition-transform duration-500 hover:-translate-y-1"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft font-mono text-sm font-medium text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-semibold text-ink">{item}</span>
              <UserRound aria-hidden="true" size={18} className="ml-auto shrink-0 text-subtle" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
