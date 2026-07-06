"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getLiveCourseImage } from "@/lib/liveImages";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const CATEGORY_STYLES = {
  Development: "bg-[#DBEAFE] text-[#2563EB]",
  Design: "bg-[#FCE7F3] text-[#DB2777]",
  AI: "bg-[#EDE9FE] text-[#7C3AED]",
  Marketing: "bg-[#FFEDD5] text-[#EA580C]",
  Cybersecurity: "bg-[#FEE2E2] text-[#DC2626]",
  Business: "bg-[#D1FAE5] text-[#059669]"
};

const COURSES = [
  {
    slug: "web-development",
    title: "Web Development",
    category: "Development",
    description: "Build full-stack applications with modern frameworks and deploy to production."
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    category: "Design",
    description: "Design beautiful, user-centred digital experiences from wireframes to prototypes."
  },
  {
    slug: "ai-and-automation",
    title: "AI & Automation",
    category: "AI",
    description: "Master AI tools and workflows reshaping every industry today."
  },
  {
    slug: "social-media-management",
    title: "AI Influencer & Social Media Management",
    category: "Marketing",
    description: "Grow brands with SEO, social media, content marketing, and analytics."
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    category: "Cybersecurity",
    description: "Protect systems and data with ethical hacking and network security skills."
  },
  {
    slug: "product-design",
    title: "No-Code Development",
    category: "Design",
    description: "Ship apps and automations without writing code using modern platforms."
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function FeaturedCourses() {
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
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent text-xs font-semibold uppercase tracking-[0.16em] md:text-sm">
              Featured Courses
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl pt-2 md:pt-5">
              Live cohorts in{" "}
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                in-demand skills
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#6B7280]">
              Curated by industry practitioner, taught live.
            </p>
          </motion.div>

          <Link
            href="/courses"
            className={`inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-6 text-sm font-semibold text-[#111111] shadow-sm transition duration-300 hover:border-[#8B5CF6] hover:text-[#8B5CF6] ${focusClasses}`}
          >
            See all courses
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 md:mt-12">
          {COURSES.map((course, index) => (
            <motion.article
              key={course.slug}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white shadow-[0_4px_24px_rgba(17,17,17,0.05)] transition-shadow hover:shadow-[0_12px_40px_rgba(17,17,17,0.09)]"
            >
              <div className="relative h-[180px] w-full overflow-hidden sm:h-[200px]">
                <Image
                  src={getLiveCourseImage(course.category, course.slug)}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span
                  className={`inline-flex w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${CATEGORY_STYLES[course.category]}`}
                >
                  {course.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#111111]">{course.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B7280]">
                  {course.description}
                </p>
                <Link
                  href={`/courses/${course.slug}`}
                  className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${focusClasses}`}
                >
                  <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                    View course
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    size={14}
                    className="text-[#8B5CF6] transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
