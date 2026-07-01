"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Career() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl p-6 md:rounded-3xl md:p-10 lg:p-12"
        >
          <Image
            src="/images/fluxBanner.png"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/25" />
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl text-[#ffffff]">
                <Briefcase aria-hidden="true" size={40} strokeWidth={2} />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#ffffff] sm:text-2xl md:text-3xl">
                Skills get you opportunities.
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#ffffff] md:text-base">
                Top students get fast-tracked to internships, remote roles and projects inside the
                Flux ecosystem and beyond.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <Link
                href="/job-opportunity"
                className={`inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] px-6 text-sm font-semibold text-white shadow-sm transition duration-300 hover:scale-[1.02] ${focusClasses}`}
              >
                Explore Opportunities
              </Link>
              <Link
                href="/flux-jobs"
                className={`inline-flex h-12 items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-6 text-sm font-semibold text-[#111111] shadow-sm transition duration-300 hover:border-[#D1D5DB] ${focusClasses}`}
              >
                Flux Jobs
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
