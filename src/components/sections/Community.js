"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Brain, Code2, Crown, Users } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const COMMUNITY_GROUPS = [
  { title: "Designers", members: "500+ members", icon: Users, tilt: "-rotate-2" },
  { title: "Developers", members: "500+ members", icon: Code2, tilt: "rotate-2" },
  { title: "AI Learners", members: "500+ members", icon: Brain, tilt: "-rotate-2" },
  { title: "Founders", members: "500+ members", icon: Crown, tilt: "rotate-2" }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Community() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] md:text-sm">
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                Community
              </span>
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl">
              You&apos;re never{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                learning alone.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5F636F] md:text-lg">
              Join thousands of designers, developers, AI builders and founders in active learning
              communities — on Telegram, WhatsApp and beyond.
            </p>
            <Link
              href="/community"
              className={`mt-6 inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] px-7 text-sm font-semibold text-white shadow-sm transition duration-300 hover:scale-[1.02] ${focusClasses}`}
            >
              Join Community
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 overflow-visible p-1">
            {COMMUNITY_GROUPS.map((group, index) => (
                <motion.article
                  key={group.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={fadeUp}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`rounded-2xl border-2 border-[#E6E7EF] bg-white p-4 shadow-[0_8px_24px_rgba(17,17,17,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B82F6] hover:shadow-[0_12px_32px_rgba(59,130,246,0.14)] md:p-5 ${group.tilt}`}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EDE9FE] text-[#8B5CF6]">
                    <group.icon aria-hidden="true" size={18} strokeWidth={2} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-[#111111] md:text-base">{group.title}</h3>
                  <p className="mt-1 text-xs text-[#5F636F] md:text-sm">{group.members}</p>
                </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
