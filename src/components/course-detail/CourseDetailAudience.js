"use client";

import { motion } from "framer-motion";
import { getCourseDetailContent } from "@/lib/courseDetail";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CourseDetailAudience({ course }) {
  const { audience } = getCourseDetailContent(course);

  return (
    <section className="bg-[#F9FAFB] py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="text-left text-2xl font-bold text-[#111111] sm:text-3xl"
        >
          Who is this for?
        </motion.h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mt-10">
          {audience.map((item, index) => (
            <motion.div
              key={item}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-[#E5E7EB] bg-white px-5 py-6 text-center text-sm font-semibold text-[#374151] md:text-base"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
