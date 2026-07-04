"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  ChevronRight,
  Clock,
  Gauge,
  MessageCircle,
  Play,
  Radio,
  Users
} from "lucide-react";
import { getCourseDetailContent } from "@/lib/courseDetail";
import { CATEGORY_STYLES } from "@/lib/courses";
import { getLiveCourseImage } from "@/lib/liveImages";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export default function CourseDetailHero({ course }) {
  const detail = getCourseDetailContent(course);
  const image = getLiveCourseImage(course.category, course.slug);

  return (
    <section className="bg-white pb-10 pt-8 md:pb-14 md:pt-12">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <Link
          href="/courses"
          className={`mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] transition-colors hover:text-[#111111] ${focusClasses}`}
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All courses
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${CATEGORY_STYLES[course.category]}`}
              >
                {course.category}
              </span>
              <span className="rounded-full bg-[#F3F4F6] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#374151]">
                {course.level}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                <Radio aria-hidden="true" size={12} />
                Live cohort
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-[2.75rem]">
              {course.title}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#6B7280] md:text-lg">
              {detail.longDescription}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/whatsapp-enrollment"
                className={`inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#22C55E] px-7 text-sm font-semibold text-white shadow-sm transition duration-300 hover:bg-[#16A34A] ${focusClasses}`}
              >
                Enroll now
                {/* <ArrowRight aria-hidden="true" size={16} /> */}
              </Link>
              <Link
                href="/live-sessions"
                className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-7 text-sm font-semibold text-[#111111] transition hover:border-[#D1D5DB] ${focusClasses}`}
              >
                <Play aria-hidden="true" size={16} className="text-[#8B5CF6]" />
                Join a class
                
                <ArrowRight aria-hidden="true" size={16} className="text-[#8B5CF6]" />
              </Link>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                { icon: Clock, label: "Duration", value: course.duration },
                { icon: Banknote, label: "Price", value: detail.price },
                { icon: Gauge, label: "Effort", value: detail.effort },
                { icon: Radio, label: "Format", value: detail.format },
                { icon: Users, label: "Cohort", value: detail.cohortSize }
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-3 md:px-4 md:py-4"
                >
                  <Icon aria-hidden="true" size={18} className="text-[#8B5CF6]" />
                  <dt className="mt-2 text-[11px] font-medium uppercase tracking-wide text-[#9CA3AF]">
                    {label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#111111]">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-r from-[#22D3EE]/30 via-transparent to-[#EC4899]/30 blur-3xl"
              aria-hidden="true"
            />

            <aside className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_12px_40px_rgba(17,17,17,0.08)] lg:rounded-3xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={image}
                  alt={course.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center"
                />
                <span
                  className={`absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs font-semibold ${CATEGORY_STYLES[course.category]}`}
                >
                  {course.category}
                </span>
              </div>
              <div className="p-5 md:p-6">
                <p className="text-sm leading-relaxed text-[#6B7280]">
                  Enrollment is handled personally via WhatsApp — no online checkout.
                </p>
                <Link
                  href="/whatsapp-enrollment"
                  className={`mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#22C55E] text-sm font-semibold text-white transition hover:bg-[#16A34A] ${focusClasses}`}
                >
                  <MessageCircle aria-hidden="true" size={18} />
                  Enroll via WhatsApp
                </Link>
              </div>
            </aside>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
