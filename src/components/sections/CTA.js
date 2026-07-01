"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, MessageCircle } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#8B5CF6]";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function CTA() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl px-6 py-12 text-center shadow-[0_20px_60px_rgba(139,92,246,0.25)] md:rounded-3xl md:px-12 md:py-16 lg:py-20"
        >
          <Image
          // Placeholder image for CTA section, replace with actual image later
            src="/images/Flux2.png"
            // src="/images/fluxBanner.png"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-black/25" />
          {/* <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6]/70 via-[#8B5CF6]/65 to-[#EC4899]/70" /> */}
          <div className="relative z-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white">
            <Compass aria-hidden="true" size={32} strokeWidth={2} />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Your next chapter starts here.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
            Join the live cohort that turns your ambition into real, in-demand skills.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              href="/courses"
              className={`inline-flex h-12 w-full items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#0E111B] shadow-lg transition duration-300 hover:scale-[1.02] sm:w-auto ${focusClasses}`}
            >
              Explore Courses
            </Link>
            <Link
              href="/live-sessions"
              className={`inline-flex h-12 w-full items-center justify-center rounded-full border border-white/60 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:bg-white/20 sm:w-auto ${focusClasses}`}
            >
              Book a Session
            </Link>
            <Link
              href="/whatsapp-enrollment"
              className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:bg-white/20 sm:w-auto ${focusClasses}`}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                <MessageCircle aria-hidden="true" size={14} strokeWidth={2} />
              </span>
              Join WhatsApp
            </Link>
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
