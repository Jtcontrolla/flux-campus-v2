"use client";

import { motion } from "framer-motion";
import { Briefcase, MonitorPlay, UserCheck, Users } from "lucide-react";

const ECOSYSTEM_ENTITIES = [
  "Flux Labs",
  "Flux Ventures",
  "Flux Creative",
  "Flux Studio",
  "Flux Foundation",
  "Flux Media"
];

const FEATURES = [
  {
    title: "Live Sessions",
    description: "Real-time classes with expert tutors — ask questions, get feedback, learn together.",
    icon: MonitorPlay
  },
  {
    title: "Practical Education",
    description: "Every cohort is built around projects you can add to your portfolio from day one.",
    icon: Briefcase
  },
  {
    title: "Personal Mentorship",
    description: "Get guidance from industry professionals who've built products at scale.",
    icon: UserCheck
  },
  {
    title: "Career Outcomes",
    description: "Graduate with credentials, projects, and a network that opens doors.",
    icon: Users
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function About() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        {/* Flux ecosystem */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="border-b border-[#F3F4F6] pb-10 md:pb-14"
        >
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#9CA3AF] md:text-sm">
            Part of the Flux Technology Ecosystem...
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-10 md:gap-x-14">
            {ECOSYSTEM_ENTITIES.map((name) => (
              <li
                key={name}
                className="text-base font-bold text-[#D1D5DB] transition-colors duration-200 hover:text-[#9CA3AF] sm:text-[14px] md:text-[16px]"
              >
                {name}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Live classroom */}
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:items-start lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#111111] sm:text-3xl md:text-4xl">
              A live classroom,{" "}
              <span className="bg-gradient-to-r from-[#EC4899] via-[#8B5CF6] to-[#3B82F6] bg-clip-text text-transparent">
                reimagined for online
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6B7280] md:mt-5 md:text-lg">
              Flux Campus brings the energy of a real classroom to your screen — live tutors, active
              cohorts, and a community that keeps you accountable every step of the way.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {FEATURES.map((feature, index) => (
              <motion.article
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`rounded-2xl border-2 border-transparent bg-[#FAFAFA] p-5 transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] md:p-6`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EDE9FE] to-[#FCE7F3] text-[#8B5CF6]">
                  <feature.icon aria-hidden="true" size={20} strokeWidth={2} />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111111] md:text-lg">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{feature.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
