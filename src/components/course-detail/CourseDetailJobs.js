"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { getCourseDetailContent } from "@/lib/courseDetail";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CourseDetailJobs({ course }) {
  const { jobs } = getCourseDetailContent(course);

  return (
    <section id="careers" className="scroll-mt-36 bg-[#F9FAFB] py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
        >
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8B5CF6]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
            Career outcomes
          </p>
          <h2 className="mt-3 text-2xl font-bold text-[#111111] sm:text-3xl">
            Jobs you&apos;ll be ready for
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#6B7280]">
            This cohort is designed around real roles. Here&apos;s where graduates take their new
            skills.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 md:mt-10">
          {jobs.map((job, index) => (
            <motion.div
              key={job}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="flex flex-col items-start rounded-2xl border border-[#E5E7EB] bg-white px-4 py-6 text-left"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE9FE] text-[#8B5CF6]">
                <Briefcase aria-hidden="true" size={18} />
              </span>
              <p className="mt-4 text-sm font-semibold text-[#111111] md:text-base">{job}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
