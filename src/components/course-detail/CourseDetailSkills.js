"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { getCourseDetailContent } from "@/lib/courseDetail";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CourseDetailSkills({ course }) {
  const { skills } = getCourseDetailContent(course);

  return (
    <section id="overview" className="scroll-mt-36 bg-white py-12 md:py-20">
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
            What you&apos;ll learn
          </p>
          <h2 className="mt-3 text-2xl font-bold text-[#111111] sm:text-3xl">
            Skills you&apos;ll walk away with
          </h2>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 md:mt-10">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="flex items-center gap-4 rounded-full border border-[#d4d4d4] bg-white px-5 py-4 md:px-6"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6] text-white">
                <Check aria-hidden="true" size={14} strokeWidth={3} />
              </span>
              <p className="text-sm font-medium leading-snug text-[#111111] md:text-base">{skill}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
