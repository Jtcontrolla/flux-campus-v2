"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ExpandingSearchDock } from "@/components/ui/expanding-search-dock";
import {
  CATEGORIES,
  CATEGORY_STYLES,
  COURSES,
  filterCourses,
  LEVELS,
  MOBILE_CATEGORY_ROWS
} from "@/lib/courses";
import { getLiveCourseImage } from "@/lib/liveImages";

const COURSES_PER_PAGE = 9;

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, delay: (index % 9) * 0.07, ease: [0.22, 1, 0.36, 1] }
  })
};

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 }
  }
};

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All");
  const [visibleCount, setVisibleCount] = useState(COURSES_PER_PAGE);

  const resetPagination = () => setVisibleCount(COURSES_PER_PAGE);

  const filteredCourses = useMemo(
    () => filterCourses(COURSES, search, activeCategory, activeLevel),
    [search, activeCategory, activeLevel]
  );

  const displayedCourses = useMemo(
    () => filteredCourses.slice(0, visibleCount),
    [filteredCourses, visibleCount]
  );

  const hasMore = visibleCount < filteredCourses.length;
  const remainingCount = filteredCourses.length - visibleCount;

  const renderCategoryButton = (category, mobile = false) => {
    const isActive = activeCategory === category;

    return (
      <button
        key={category}
        type="button"
        onClick={() => {
          setActiveCategory(category);
          resetPagination();
        }}
        className={`rounded-full font-medium transition-all duration-200 ${focusClasses} ${
          mobile
            ? "min-w-0 flex-1 basis-0 px-1 py-2.5 text-center text-[10px] leading-tight sm:text-[11px]"
            : "shrink-0 px-4 py-2.5 text-sm lg:px-5"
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
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex flex-col items-start justify-start text-left"
        >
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
        </motion.section>

        {/* Search & Filters */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 w-full md:mt-12"
        >
          <ExpandingSearchDock
            value={search}
            onChange={(value) => {
              setSearch(value);
              resetPagination();
            }}
            placeholder="Search courses..."
          />

          <div className="mt-6 flex flex-col gap-1.5 md:hidden">
            {MOBILE_CATEGORY_ROWS.map((row) => (
              <div key={row.join("-")} className="flex w-full gap-1.5">
                {row.map((category) => renderCategoryButton(category, true))}
              </div>
            ))}
          </div>

          <div className="mt-6 hidden flex-wrap justify-start gap-2 md:flex">
            {CATEGORIES.map((category) => renderCategoryButton(category))}
          </div>

          <div className="mt-3 flex flex-nowrap justify-between gap-1.5 sm:gap-2 md:justify-start md:flex-wrap">
            {LEVELS.map((level) => {
              const isActive = activeLevel === level;

              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => {
                    setActiveLevel(level);
                    resetPagination();
                  }}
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

          {filteredCourses.length > 0 ? (
            <p className="mt-4 text-sm text-[#9CA3AF]">
              Showing {Math.min(visibleCount, filteredCourses.length)} of{" "}
              {filteredCourses.length} course{filteredCourses.length !== 1 ? "s" : ""}
            </p>
          ) : null}
        </motion.section>

        {/* Course Grid */}
        <section className="mt-8 md:mt-10" aria-label="Course listings">
          {filteredCourses.length > 0 ? (
            <>
              <motion.div
                key={`${activeCategory}-${activeLevel}-${search}-${visibleCount}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={gridVariants}
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
              >
                {displayedCourses.map((course, index) => (
                  <motion.article
                    key={course.slug}
                    custom={index}
                    variants={cardVariants}
                    whileHover={{ y: -6, transition: { type: "spring", stiffness: 400, damping: 22 } }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white shadow-[0_4px_24px_rgba(17,17,17,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(17,17,17,0.10)]"
                  >
                    <div className="relative h-[200px] w-full overflow-hidden sm:h-[220px] lg:h-[240px]">
                      <Image
                        src={getLiveCourseImage(course.category, course.slug)}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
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
              </motion.div>

              {hasMore ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="mt-10 flex justify-center md:mt-12"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((count) =>
                        Math.min(count + COURSES_PER_PAGE, filteredCourses.length)
                      )
                    }
                    className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-8 text-sm font-semibold text-[#111111] shadow-sm transition-all duration-300 hover:border-[#8B5CF6] hover:text-[#8B5CF6] hover:shadow-md ${focusClasses}`}
                  >
                    Load more courses
                    <span className="text-[#9CA3AF]">({remainingCount} remaining)</span>
                  </button>
                </motion.div>
              ) : null}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-dashed border-[#E5E7EB] bg-[#FAFAFA] px-6 py-16 text-center"
            >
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
                  resetPagination();
                }}
                className={`mt-6 inline-flex h-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-5 text-sm font-medium text-[#374151] transition-colors duration-200 hover:border-[#D1D5DB] hover:text-[#111111] ${focusClasses}`}
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </section>
      </div>
    </main>
  );
}
