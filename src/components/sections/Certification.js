"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Certification() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px] lg:gap-16 xl:grid-cols-[1fr_480px]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="relative mx-auto w-full lg:mx-0"
          >
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-[#22D3EE]/30 via-transparent to-[#EC4899]/30 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex min-h-[200px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(139,92,246,0.15)] md:rounded-3xl md:p-8">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDE9FE] text-[#8B5CF6]">
                  <BadgeCheck aria-hidden="true" size={24} strokeWidth={2} />
                </div>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CA3AF] md:text-xs">
                  Certificate of completion
                </p>
                <h3 className="mt-2 text-xl font-bold text-[#111111] md:text-2xl">Flux Campus</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5F636F] md:text-base">
                  Awarded to ambitious learners who complete a cohort.
                </p>
              </div>


              <div
                className="mt-6 h-1 w-full max-w-[240px] rounded-full bg-gradient-to-r from-[#22D3EE] via-[#8B5CF6] to-[#EC4899]"
                aria-hidden="true"
              /> 



              {/* {Image of the certificate} */}
              {/* <Image
                src="/images/homepage/homepage-certificate.png"
                alt="Flux Campus certificate of completion"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-center"
              /> */}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full lg:max-w-[420px] lg:justify-self-end xl:max-w-[480px]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] md:text-sm">
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                Certification
              </span>
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl">
              Credentials that{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                actually mean something.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5F636F] md:text-lg">
              Earn a verifiable Flux Campus certificate by completing your live cohort and capstone
              project.
            </p>
            <Link
              href="/certification"
              className={`mt-8 inline-flex h-11 items-center justify-center rounded-full border border-[#E6E7EF] bg-white px-6 text-sm font-semibold text-[#111111] shadow-sm transition duration-300 hover:border-[#8B5CF6] hover:text-[#8B5CF6] ${focusClasses}`}
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
