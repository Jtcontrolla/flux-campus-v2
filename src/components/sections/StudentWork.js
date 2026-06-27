"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2";

const PROJECTS = [
  { label: "UI/UX", emoji: "🎨", count: "12+ projects" },
  { label: "Development", emoji: "💻", count: "12+ projects" },
  { label: "AI", emoji: "🤖", count: "12+ projects" },
  { label: "Marketing", emoji: "📈", count: "12+ projects" },
  { label: "Product", emoji: "🧩", count: "12+ projects" }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function StudentWork() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] md:text-sm">
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                Student work
              </span>
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl">
              What our students{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                ship
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#6B7280]">Real work from real cohorts.</p>
          </motion.div>

          <Link
            href="/student-projects"
            className={`inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-6 text-sm font-semibold text-[#111111] shadow-sm transition duration-300 hover:border-[#8B5CF6] hover:text-[#8B5CF6] ${focusClasses}`}
          >
            View Student Projects
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="-mx-4 mt-8 flex gap-4 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-5 [&::-webkit-scrollbar]:hidden">
          {PROJECTS.map((project, index) => (
              <motion.article
                key={project.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="flex min-w-[148px] shrink-0 flex-col items-center rounded-2xl border-2 border-transparent bg-white p-5 text-center shadow-[0_4px_24px_rgba(17,17,17,0.05)] transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_8px_30px_rgba(59,130,246,0.12)] md:min-w-0 md:p-6"
              >
                <span className="text-3xl leading-none md:text-4xl" aria-hidden="true">
                  {project.emoji}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#111111] md:text-lg">{project.label}</h3>
                <p className="mt-1 text-sm text-[#6B7280]">{project.count}</p>
              </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
