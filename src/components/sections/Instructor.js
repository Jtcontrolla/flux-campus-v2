"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function BecomeInstructor() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start gap-6 rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgba(17,17,17,0.08)] sm:flex-row sm:items-center sm:justify-between md:rounded-3xl md:p-8 lg:p-10"
        >
          <div>
            <div className="flex h-10 w-10 items-center justify-center text-[#8B5CF6]">
              <GraduationCap aria-hidden="true" size={28} strokeWidth={2} />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#111111] sm:text-2xl md:text-3xl">
              Teach the next generation.
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#6B7280] md:text-base">
              Are you a senior practitioner? Bring your craft to a live cohort and shape the next
              generation of digital talent.
            </p>
          </div>

          <Link
            href="/become-instructor"
            className={`inline-flex h-12 w-full shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] px-6 text-sm font-semibold text-white shadow-sm transition duration-300 hover:scale-[1.02] sm:w-auto ${focusClasses}`}
          >
            Apply as Instructor
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
