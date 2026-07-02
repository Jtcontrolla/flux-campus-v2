"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#7B4DFF]";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CourseDetailCTA({ course }) {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl px-6 py-12 text-center shadow-[0_20px_60px_rgba(139,92,246,0.25)] md:rounded-3xl md:px-12 md:py-16"
        >
          <Image
            src="/images/Flux2.png"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/25" aria-hidden="true" />

          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Ready to join {course.title}?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
              Seats are limited per cohort. Enrollment happens personally via WhatsApp so we can
              place you in the right class.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/whatsapp-enrollment"
                className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#22C55E] px-7 text-sm font-semibold text-white shadow-lg transition hover:bg-[#16A34A] sm:w-auto ${focusClasses}`}
              >
                <MessageCircle aria-hidden="true" size={18} />
                Enroll now
              </Link>
              <Link
                href="/contact"
                className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto ${focusClasses}`}
              >
                Talk to us
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
