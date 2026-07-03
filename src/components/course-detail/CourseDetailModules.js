"use client";

import { motion } from "framer-motion";
import { getCourseDetailContent } from "@/lib/courseDetail";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CourseDetailModules({ course }) {
  const { modules } = getCourseDetailContent(course);

  return (
    <section id="modules" className="scroll-mt-36 bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <div className="mr-auto w-full max-w-3xl lg:max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8B5CF6]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
              Curriculum
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#111111] sm:text-3xl">
              6 modules, built to ship
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#6B7280]">
              Every module pairs live teaching with a hands-on build, so you learn by making real
              things.
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 md:mt-10">
          {modules.map((module, index) => (
            <motion.article
              key={module.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-5 md:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-[#E5E7EB]">{module.number}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-xs font-bold text-white">
                  {module.number}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#111111]">{module.title}</h3>
              {module.topics?.length ? (
                <ul className="mt-3 space-y-1.5">
                  {module.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-sm text-[#6B7280]">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8B5CF6]" aria-hidden="true" />
                      {topic}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{module.description}</p>
              )}
            </motion.article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
