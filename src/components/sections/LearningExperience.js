"use client";

import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  FolderKanban,
  MessageCircle,
  UserPlus,
  Video
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Choose your course",
    description: "Browse live cohorts in AI, design, dev and more.",
    icon: BookOpen
  },
  {
    number: "02",
    title: "Book / enroll",
    description: "Tap enroll — we'll redirect you to WhatsApp.",
    icon: UserPlus
  },
  {
    number: "03",
    title: "Admin onboarding",
    description: "Our team manually onboards every student.",
    icon: Video
  },
  {
    number: "04",
    title: "Join live classes",
    description: "Show up, learn live, ask questions in real time.",
    icon: MessageCircle
  },
  {
    number: "05",
    title: "Build projects",
    description: "Apply skills with hands-on, portfolio-ready builds.",
    icon: FolderKanban
  },
  {
    number: "06",
    title: "Get certified",
    description: "Earn a Flux Campus certificate and career opportunities.",
    icon: Award
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function LearningExperience() {
  return (
    <section className="bg-[#F9FAFB] py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] md:text-sm">
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              The Learning Experience
            </span>
          </p>
          <h2 className="pt-2 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:pt-5 md:text-5xl">
            How learning at{" "}
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              Flux Campus
            </span>{" "}
            works
          </h2>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 md:mt-12">
          {STEPS.map((step, index) => (
              <motion.article
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-2xl border-2 border-[#E5E7EB] bg-white p-5 transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] md:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#8B5CF6] md:text-3xl">{step.number}</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#EDE9FE] to-[#FCE7F3] text-[#8B5CF6]">
                    <step.icon aria-hidden="true" size={18} strokeWidth={2} />
                  </div>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111111] md:text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{step.description}</p>
              </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
