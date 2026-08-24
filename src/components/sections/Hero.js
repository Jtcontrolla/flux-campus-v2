"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  MessageCircle,
  Play,
  Rocket,
  Sparkles,
  Users
} from "lucide-react";

const features = [
  { label: "Live Tutors", icon: Users },
  { label: "Real Projects", icon: Rocket },
  { label: "Collaborate", icon: MessageCircle },
];

const stats = [
  {
    label: "Courses",
    value: "20+",
    description: "In-Demand Courses",
    icon: BookOpen
  },
  {
    label: "Learning",
    value: "Live",
    description: "Interactive Learning",
    icon: Play
  },
  {
    label: "Tutors",
    value: "Expert",
    description: "Tutors & Mentors",
    icon: GraduationCap
  },
  {
    label: "Community",
    value: "Community",
    description: "Built for Growth",
    icon: Users
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B4DFF] focus-visible:ring-offset-2";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC]">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(79,123,255,0.10),rgba(255,255,255,0)_34%,rgba(217,70,239,0.12))]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:pb-8 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.86fr_1.14fr] xl:gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.08 }}
            className="text-center lg:text-left"
          >
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-2 text-sm font-semibold text-[#475569] shadow-[0_16px_45px_rgba(15,23,42,0.08)] backdrop-blur lg:mx-0"
            >
              <Sparkles aria-hidden="true" size={16} className="text-[#7B4DFF]" />
              AI-era skills academy
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-[64px] font-extrabold leading-[0.92] tracking-normal text-[#0F172A] sm:text-[88px] lg:text-[74px] xl:text-[100px]"
            >
              <span className="block">Learn.</span>
              <span className="block">Build.</span>
              <span className="block bg-gradient-to-r from-[#4F7BFF] via-[#7B4DFF] to-[#D946EF] bg-clip-text text-transparent">
                Flourish.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mx-auto mt-7 max-w-[550px] text-lg lg:text-[16px] leading-8 text-[#475569] sm:text-xl lg:mx-0"
            >
              Flux Campus is the online-first academy replicating the live classroom in the digital era. Real tutors, real community, real outcomes in AI, design, development and more.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start"
            >
              {features.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex  flex-cols-1 h-11  lg:text-[11px] items-center gap-2 rounded-full border border-white/80 bg-white/75 px-3.5 text-[12px] font-medium text-[#0F172A] shadow-[0_14px_36px_rgba(79,123,255,0.10)] backdrop-blur-md"
                >
                  <span className="flex h-7 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#EEF2FF] to-[#FCE7F3] text-[#7B4DFF]">
                    <Icon aria-hidden="true" size={12} strokeWidth={2.25} />
                  </span>
                  {label}
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Link
                href="/courses"
                className={`group inline-flex lg:text-[14px] h-10 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4F7BFF] via-[#7B4DFF] to-[#D946EF] px-4 text-base font-semibold text-white shadow-[0_22px_50px_rgba(123,77,255,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_60px_rgba(123,77,255,0.34)] sm:w-auto ${focusClasses}`}
              >
                Explore Courses
                <ArrowRight
                  aria-hidden="true"
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1 mt-0.5"
                />
              </Link>
              <Link
                href="/whatsapp-enrollment"
                className={`inline-flex lg:text-[14px] h-10 w-full items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-4 text-base font-semibold text-[#0F172A] shadow-[0_12px_32px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-0.5 hover:border-[#A5B4FC] hover:bg-[#F8FAFC] sm:w-auto ${focusClasses}`}
              >
                Enroll Now
              </Link>
              <Link target="_blank"
                href="https://docs.google.com/forms/d/e/1FAIpQLSeU6jEECXj5r7TLSf2STjiWv5lkW1zTrT53vOuJjeUqIK7wnA/viewform?usp=sharing&ouid=103802511792012202931"
                className={`inline-flex lg:text-[14px] h-10 w-full items-center justify-center rounded-full border border-red-500 bg-red-500 px-4 text-base font-semibold text-white shadow-[0_12px_32px_rgba(15,23,42,0.06)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-red-600 hover:text-white sm:w-auto pulse-glow ${focusClasses}`}
              >
                Apply for Scholarship
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 34, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
            className="relative mx-auto w-full max-w-[580px]"
          >
            <div className="relative aspect-[1.12/1] overflow-hidden rounded-[40px] border border-white/80 bg-white/65 p-3 shadow-[0_30px_100px_rgba(79,123,255,0.22)] backdrop-blur-xl sm:p-4">
              <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(79,123,255,0.20),rgba(255,255,255,0)_42%,rgba(217,70,239,0.22))]" />
              <div className="relative h-full overflow-hidden rounded-[30px] bg-[#EDEBFF]">
                <Image
                  src="/images/Homepage3.png"
                  alt="A Flux Campus learner working on a laptop with modern learning interface cards"
                  fill
                  preload
                  sizes="(max-width: 900px) 100vw, 760px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45, ease: "easeOut" }}
              className="absolute -left-2 top-8 hidden rounded-3xl border border-white/80 bg-white/85 p-4 shadow-[0_22px_54px_rgba(15,23,42,0.12)] backdrop-blur-md sm:block lg:-left-8"
            >
              <p className="text-sm font-semibold text-[#0F172A]">Live Class</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="h-9 w-9 rounded-full border-2 border-white bg-gradient-to-br from-[#0F172A] to-[#7B4DFF]" />
                  <span className="h-9 w-9 rounded-full border-2 border-white bg-gradient-to-br from-[#4F7BFF] to-[#D946EF]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">UI/UX Design</p>
                  <p className="text-xs text-[#64748B]">Session live now</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: "easeOut" }}
              className="absolute -right-1 bottom-10 hidden rounded-3xl border border-white/80 bg-white/85 p-4 shadow-[0_22px_54px_rgba(15,23,42,0.12)] backdrop-blur-md md:block lg:-right-6"
            >
              <div className="flex items-center justify-between gap-8">
                <p className="text-sm font-semibold text-[#0F172A]">Project Growth</p>
                <span className="text-sm font-semibold text-[#7B4DFF]">+68%</span>
              </div>
              <div className="mt-4 h-16 w-40 rounded-2xl bg-gradient-to-t from-[#EEF2FF] to-white p-3">
                <svg viewBox="0 0 160 54" aria-hidden="true" className="h-full w-full">
                  <path
                    d="M4 42 C22 32 29 36 43 27 C56 18 65 34 80 22 C95 10 103 22 116 14 C133 3 140 9 156 4"
                    fill="none"
                    stroke="url(#heroChartGradient)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="heroChartGradient" x1="0" x2="160" y1="0" y2="0">
                      <stop stopColor="#4F7BFF" />
                      <stop offset="0.55" stopColor="#7B4DFF" />
                      <stop offset="1" stopColor="#D946EF" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.25 }}
          className="mt-12 rounded-[28px] border border-white/80 bg-white/85 p-4 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:p-6 lg:mt-14"
        >
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {stats.map(({ label, value, description, icon: Icon }, index) => (
              <div
                key={label}
                className={`flex items-center gap-4 rounded-2xl p-4 ${
                  index > 0 ? "lg:border-l lg:border-[#E5E7EB]" : ""
                }`}
              >
                <dt className="sr-only">{label}</dt>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EEF2FF] via-white to-[#FCE7F3] text-[#7B4DFF] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.9),0_12px_30px_rgba(123,77,255,0.14)]">
                  <Icon aria-hidden="true" size={20} strokeWidth={2.25} />
                </div>
                <div>
                  <dd className="text-2xl lg:text-[18px] font-extrabold leading-tight text-[#0F172A]">{value}</dd>
                  <p className="mt-1 text-base lg:text-[15px] leading-tight text-[#475569]">{description}</p>
                </div>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
