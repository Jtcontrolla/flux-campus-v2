"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ExpandingSearchDock } from "@/components/ui/expanding-search-dock";

const CATEGORIES = ["All", "AI", "Design", "Development", "Marketing", "Security", "Business"];
const MOBILE_CATEGORY_ROWS = [
  ["All", "AI", "Design", "Development"],
  ["Marketing", "Security", "Business"]
];
const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];

const CATEGORY_STYLES = {
  AI: "bg-[#EDE9FE] text-[#7C3AED]",
  Design: "bg-[#FCE7F3] text-[#DB2777]",
  Development: "bg-[#DBEAFE] text-[#2563EB]",
  Marketing: "bg-[#FFEDD5] text-[#EA580C]",
  Security: "bg-[#FEE2E2] text-[#DC2626]",
  Business: "bg-[#D1FAE5] text-[#059669]"
};

const COURSES = [
  {
    slug: "ai-tools-mastery",
    title: "AI Tools Mastery",
    category: "AI",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-ai-tools.png",
    imageBg: "from-[#EDE9FE] via-[#F5F3FF] to-[#FCE7F3]",
    description:
      "Master the AI tools reshaping every industry — from ChatGPT and Midjourney to automation workflows that save hours every week."
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    category: "Design",
    level: "Beginner",
    duration: "10 weeks",
    image: "/images/courses/course-ui-ux.png",
    imageBg: "from-[#FCE7F3] via-[#FDF2F8] to-[#EDE9FE]",
    description:
      "Learn to design beautiful, user-centred digital experiences. From wireframes to high-fidelity prototypes using Figma and modern design systems."
  },
  {
    slug: "software-development",
    title: "Software Development",
    category: "Development",
    level: "Intermediate",
    duration: "12 weeks",
    image: "/images/courses/course-software-dev.png",
    imageBg: "from-[#DBEAFE] via-[#EFF6FF] to-[#EDE9FE]",
    description:
      "Build real applications from scratch. Learn modern frameworks, version control, and deployment — with live code reviews from expert tutors."
  },
  {
    slug: "cybersecurity-essentials",
    title: "Cybersecurity Essentials",
    category: "Security",
    level: "Intermediate",
    duration: "10 weeks",
    image: "/images/courses/course-cybersecurity.png",
    imageBg: "from-[#EDE9FE] via-[#F5F3FF] to-[#E0E7FF]",
    description:
      "Protect systems and data in an increasingly connected world. Learn ethical hacking, network security, and incident response hands-on."
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    category: "Marketing",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-digital-marketing.png",
    imageBg: "from-[#FFEDD5] via-[#FFF7ED] to-[#FCE7F3]",
    description:
      "Grow brands and drive results with modern marketing strategies — SEO, social media, content marketing, and analytics that actually convert."
  },
  {
    slug: "product-design",
    title: "Product Design",
    category: "Design",
    level: "Advanced",
    duration: "12 weeks",
    image: "/images/courses/course-product-design.png",
    imageBg: "from-[#D1FAE5] via-[#ECFDF5] to-[#EDE9FE]",
    description:
      "Design products people love. Learn design thinking, user research, prototyping, and handoff workflows used by top product teams."
  },
  {
    slug: "business-entrepreneurship",
    title: "Business & Entrepreneurship",
    category: "Business",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-business.png",
    imageBg: "from-[#EDE9FE] via-[#F5F3FF] to-[#DBEAFE]",
    description:
      "Turn ideas into ventures. Learn business models, fundraising, marketing, and launch strategies from founders who've done it before."
  },
  {
    slug: "no-code-development",
    title: "No-Code Development",
    category: "Development",
    level: "Beginner",
    duration: "6 weeks",
    image: "/images/courses/course-nocode.png",
    imageBg: "from-[#DBEAFE] via-[#EFF6FF] to-[#EDE9FE]",
    description:
      "Build apps and automations without writing code. Master platforms like Webflow, Bubble, and Zapier to ship products fast."
  }
];

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: index * 0.06, ease: "easeOut" }
  })
};

function filterCourses(courses, search, category, level) {
  const query = search.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesSearch =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.category.toLowerCase().includes(query);

    const matchesCategory = category === "All" || course.category === category;
    const matchesLevel = level === "All" || course.level === level;

    return matchesSearch && matchesCategory && matchesLevel;
  });
}

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All");

  const filteredCourses = useMemo(
    () => filterCourses(COURSES, search, activeCategory, activeLevel),
    [search, activeCategory, activeLevel]
  );

  const renderCategoryButton = (category, mobile = false) => {
    const isActive = activeCategory === category;

    return (
      <button
        key={category}
        type="button"
        onClick={() => setActiveCategory(category)}
        className={`rounded-full font-medium transition-all duration-200 ${focusClasses} ${
          mobile
            ? "min-w-0 flex-1 basis-0 px-1 py-2.5 text-center text-[10px] leading-tight sm:text-[11px]"
            : "shrink-0 px-5 py-2.5 text-sm"
        } ${
          isActive
            ? "bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white shadow-sm"
            : "border border-[#E5E7EB] bg-white text-[#374151] hover:border-[#D1D5DB] hover:text-[#111111]"
        }`}
      >
        {category}
      </button>
    );
  };

  return (
    <main className="bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-20 pt-14 md:px-6 md:pb-24 md:pt-16 lg:pt-20">
        {/* Hero */}
        <section className="flex flex-col items-start justify-start text-left">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B5CF6] md:text-[13px]">
            Live Cohorts
          </p>

          <h1 className="mt-4 max-w-[720px] text-[2rem] font-bold leading-[1.15] tracking-tight text-[#111111] sm:text-[2.75rem] lg:text-[3.25rem]">
            Every course is{" "}
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              live and taught.
            </span>
          </h1>

          <p className="mt-5 max-w-[600px] text-base leading-relaxed text-[#6B7280] md:text-lg">
            Find the cohort built for where you are — and where you want to go.
          </p>
        </section>

        {/* Search & Filters */}
        <section className="mt-10 w-full md:mt-12">
          <ExpandingSearchDock
            value={search}
            onChange={setSearch}
            placeholder="Search courses..."
          />

          {/* Mobile: two balanced rows spanning full width */}
          <div className="mt-6 flex flex-col gap-1.5 md:hidden">
            {MOBILE_CATEGORY_ROWS.map((row) => (
              <div key={row.join("-")} className="flex w-full gap-1.5">
                {row.map((category) => renderCategoryButton(category, true))}
              </div>
            ))}
          </div>

          {/* Desktop: wrapped pills */}
          <div className="mt-6 hidden flex-wrap justify-start gap-2 md:flex">
            {CATEGORIES.map((category) => renderCategoryButton(category))}
          </div>

          <div className="mt-3 flex flex-nowrap justify-between md:justify-start lg:justify-start gap-1.5 sm:gap-2 md:flex-wrap">
            {LEVELS.map((level) => {
              const isActive = activeLevel === level;

              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setActiveLevel(level)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-all duration-200 sm:px-4 sm:py-2 sm:text-[13px] ${focusClasses} ${
                    isActive
                      ? "bg-[#111111] text-white shadow-sm"
                      : "border border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#D1D5DB] hover:text-[#111111]"
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </section>

        {/* Course Grid */}
        <section className="mt-12 md:mt-14" aria-label="Course listings">
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredCourses.map((course, index) => (
                <motion.article
                  key={course.slug}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white shadow-[0_4px_24px_rgba(17,17,17,0.06)] transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(17,17,17,0.10)]"
                >
                  <div
                    className={`relative flex h-[180px] items-center justify-center bg-gradient-to-br ${course.imageBg} sm:h-[200px]`}
                  >
                    <Image
                      src={course.image}
                      alt=""
                      width={120}
                      height={120}
                      className="h-[88px] w-[88px] object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[100px] sm:w-[100px]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${CATEGORY_STYLES[course.category]}`}
                      >
                        {course.category}
                      </span>
                      <span className="text-xs text-[#9CA3AF]">
                        {course.level} · {course.duration}
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-bold leading-snug text-[#111111] sm:text-xl">
                      {course.title}
                    </h2>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6B7280]">
                      {course.description}
                    </p>

                    <Link
                      href={`/courses/${course.slug}`}
                      className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] transition-colors duration-200 hover:text-[#8B5CF6] ${focusClasses}`}
                    >
                      View course
                      <ArrowRight
                        aria-hidden="true"
                        size={16}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#E5E7EB] bg-[#FAFAFA] px-6 py-16 text-center">
              <p className="text-lg font-semibold text-[#111111]">No courses found</p>
              <p className="mt-2 text-sm text-[#6B7280]">
                Try adjusting your search or filters to find what you&apos;re looking for.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                  setActiveLevel("All");
                }}
                className={`mt-6 inline-flex h-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-5 text-sm font-medium text-[#374151] transition-colors duration-200 hover:border-[#D1D5DB] hover:text-[#111111] ${focusClasses}`}
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
