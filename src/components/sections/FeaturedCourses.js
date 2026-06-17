"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const CATEGORY_STYLES = {
  Development: "bg-[#DBEAFE] text-[#2563EB]",
  Design: "bg-[#FCE7F3] text-[#DB2777]",
  AI: "bg-[#EDE9FE] text-[#7C3AED]",
  Marketing: "bg-[#FFEDD5] text-[#EA580C]",
  Security: "bg-[#FEE2E2] text-[#DC2626]",
  Business: "bg-[#D1FAE5] text-[#059669]"
};

const COURSES = [
  {
    slug: "software-development",
    title: "Web Development",
    category: "Development",
    image: "/images/courses/course-software-dev.png",
    imageBg: "from-[#DBEAFE] via-[#EFF6FF] to-[#EDE9FE]",
    description: "Build full-stack applications with modern frameworks and deploy to production."
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    category: "Design",
    image: "/images/courses/course-ui-ux.png",
    imageBg: "from-[#FCE7F3] via-[#FDF2F8] to-[#EDE9FE]",
    description: "Design beautiful, user-centred digital experiences from wireframes to prototypes."
  },
  {
    slug: "ai-tools-mastery",
    title: "AI & Machine Learning",
    category: "AI",
    image: "/images/courses/course-ai-tools.png",
    imageBg: "from-[#EDE9FE] via-[#F5F3FF] to-[#FCE7F3]",
    description: "Master AI tools and workflows reshaping every industry today."
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    category: "Marketing",
    image: "/images/courses/course-digital-marketing.png",
    imageBg: "from-[#FFEDD5] via-[#FFF7ED] to-[#FCE7F3]",
    description: "Grow brands with SEO, social media, content marketing, and analytics."
  },
  {
    slug: "cybersecurity-essentials",
    title: "Cybersecurity",
    category: "Security",
    image: "/images/courses/course-cybersecurity.png",
    imageBg: "from-[#EDE9FE] via-[#F5F3FF] to-[#E0E7FF]",
    description: "Protect systems and data with ethical hacking and network security skills."
  },
  {
    slug: "no-code-development",
    title: "No-Code Development",
    category: "Business",
    image: "/images/courses/course-nocode.png",
    imageBg: "from-[#DBEAFE] via-[#EFF6FF] to-[#EDE9FE]",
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
              <div
                className={`relative flex h-[160px] items-center justify-center bg-gradient-to-br ${course.imageBg} sm:h-[180px]`}
              >
                <Image
                  src={course.image}
                  alt=""
                  width={100}
                  height={100}
                  className="h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24"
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
