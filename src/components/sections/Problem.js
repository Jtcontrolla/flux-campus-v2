"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const OLD_WAY = [
  "Lonely video binges",
  "No live tutor interaction",
  "No accountability",
  "Too theoretical, no projects",
  "Endless dropouts"
];

const FLUX_WAY = [
  "Live classes with real tutors",
  "Instant Q&A and feedback",
  "Active peer community",
  "Hands-on, real-world projects",
  "Manual admin onboarding"
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Problem() {
  return (
    <section className="bg-[#F9FAFB] py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] md:text-sm">
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              The problem we solve
            </span>
          </p>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-5xl">
            Traditional online courses are{" "}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent">
              broken.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#6B7280] md:mt-5 md:text-[16px] lg:text-[18px]">
            Pre-recorded videos. No accountability. No interaction. 3% completion rates. We rebuilt
            online learning from the ground up.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-8">
          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="rounded-2xl border border-[#FCA5A5] bg-white p-6 md:p-8"
          >
            <h3 className="text-lg font-bold text-[#111111] md:text-xl">The old way</h3>
            <ul className="mt-5 space-y-4">
              {OLD_WAY.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FEE2E2] text-[#DC2626]">
                    <X aria-hidden="true" size={12} strokeWidth={2.5} />
                  </span>
                  <span className="text-sm leading-relaxed text-[#6B7280] md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl bg-white p-6 shadow-[0_8px_40px_rgba(139,92,246,0.10)] md:p-8"
          >
            <h3 className="text-lg font-bold text-[#111111] md:text-xl">
              The{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                Flux Campus
              </span>{" "}
              way
            </h3>
            <ul className="mt-5 space-y-4">
              {FLUX_WAY.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-[#8B5CF6]">
                    <Check aria-hidden="true" size={12} strokeWidth={2.5} />
                  </span>
                  <span className="text-sm leading-relaxed text-[#374151] md:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
