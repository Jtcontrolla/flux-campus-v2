"use client";

import { motion } from "framer-motion";
import { Award, Calendar } from "lucide-react";
import { getCourseDetailContent } from "@/lib/courseDetail";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CourseDetailMentor({ course }) {
  const { mentor } = getCourseDetailContent(course);

  return (
    <section id="mentors" className="scroll-mt-36 bg-[#f3f6fd] py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mx-auto w-full max-w-3xl lg:max-w-4xl"
        >
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8B5CF6]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
            Your instructor
          </p>

          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-4 flex flex-col gap-6 rounded-3xl border border-[#E5E7EB] bg-[#ffffff] p-6 sm:flex-row sm:items-start sm:gap-8 md:mt-5 md:p-8"
          >
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-xl font-bold text-white sm:h-24 sm:w-24 sm:text-2xl"
              aria-hidden="true"
            >
              {mentor.initials}
            </div>

            <div className="flex min-w-0 flex-1 flex-col items-start text-left">
              <h3 className="text-xl font-bold text-[#111111] md:text-2xl">{mentor.name}</h3>
              <p className="mt-1 text-sm font-semibold text-[#8B5CF6] md:text-base">{mentor.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#6B7280] md:text-base">{mentor.bio}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#6B7280]">
                <span className="inline-flex items-center gap-2">
                  <Calendar aria-hidden="true" size={16} className="text-[#8B5CF6]" />
                  Live weekly sessions
                </span>
                <span className="inline-flex items-center gap-2">
                  <Award aria-hidden="true" size={16} className="text-[#8B5CF6]" />
                  Verified certificate
                </span>
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
