"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ExpandingSearchDock } from "@/components/ui/expanding-search-dock";

const COURSES_PER_PAGE = 9;

const CATEGORIES = [
  "All",
  "AI",
  "Design",
  "Development",
  "Marketing",
  "Business",
  "Management",
  "Cybersecurity",
  "Data"
];

const MOBILE_CATEGORY_ROWS = [
  ["All", "AI", "Design", "Development"],
  ["Marketing", "Business", "Management"],
  ["Cybersecurity", "Data"]
];

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];

const CATEGORY_STYLES = {
  AI: "bg-[#EDE9FE] text-[#7C3AED]",
  Design: "bg-[#FCE7F3] text-[#DB2777]",
  Development: "bg-[#DBEAFE] text-[#2563EB]",
  Marketing: "bg-[#FFEDD5] text-[#EA580C]",
  Business: "bg-[#D1FAE5] text-[#059669]",
  Management: "bg-[#E0E7FF] text-[#4338CA]",
  Cybersecurity: "bg-[#FEE2E2] text-[#DC2626]",
  Data: "bg-[#CFFAFE] text-[#0891B2]"
};

const COURSES = [
  // Design & Product
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    category: "Design",
    level: "Beginner",
    duration: "10 weeks",
    image: "/images/courses/course-ui-ux.png",
    imageBg: "from-[#FCE7F3] via-[#FDF2F8] to-[#EDE9FE]",
    description:
      "Learn to design beautiful, user-centred digital experiences — from wireframes to high-fidelity prototypes."
  },
  {
    slug: "product-design",
    title: "Product Design",
    category: "Design",
    level: "Intermediate",
    duration: "12 weeks",
    image: "/images/courses/course-product-design.png",
    imageBg: "from-[#D1FAE5] via-[#ECFDF5] to-[#EDE9FE]",
    description:
      "Master design thinking, user research, and prototyping workflows used by top product teams."
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    category: "Design",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-graphic-design.png",
    imageBg: "from-[#FCE7F3] via-[#FFF1F2] to-[#EDE9FE]",
    description:
      "Create stunning visual assets for brands, social media, and print with professional design principles."
  },
  // Development
  {
    slug: "frontend-development",
    title: "Frontend Development",
    category: "Development",
    level: "Beginner",
    duration: "12 weeks",
    image: "/images/courses/course-frontend-dev.png",
    imageBg: "from-[#DBEAFE] via-[#EFF6FF] to-[#EDE9FE]",
    description:
      "Build responsive, interactive interfaces with HTML, CSS, JavaScript, and modern frontend frameworks."
  },
  {
    slug: "web-development",
    title: "Web Development",
    category: "Development",
    level: "Intermediate",
    duration: "12 weeks",
    image: "/images/courses/course-software-dev.png",
    imageBg: "from-[#DBEAFE] via-[#EFF6FF] to-[#E0E7FF]",
    description:
      "Go full-stack — build and deploy real web applications with live code reviews from expert tutors."
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "Development",
    level: "Intermediate",
    duration: "10 weeks",
    image: "/images/courses/course-mobile-app.png",
    imageBg: "from-[#EDE9FE] via-[#DBEAFE] to-[#FCE7F3]",
    description:
      "Design and build mobile apps for iOS and Android — from concept to App Store deployment."
  },
  // Artificial Intelligence
  {
    slug: "ai-and-automation",
    title: "AI and Automation",
    category: "AI",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-ai-tools.png",
    imageBg: "from-[#EDE9FE] via-[#F5F3FF] to-[#FCE7F3]",
    description:
      "Automate workflows and boost productivity with cutting-edge AI tools used across every industry."
  },
  {
    slug: "ai-prompt-engineering",
    title: "AI Prompt Engineering",
    category: "AI",
    level: "Beginner",
    duration: "6 weeks",
    image: "/images/courses/course-ai-prompt.png",
    imageBg: "from-[#EDE9FE] via-[#F5F3FF] to-[#DBEAFE]",
    description:
      "Craft precise prompts that unlock the full power of large language models for any task."
  },
  {
    slug: "ai-in-development",
    title: "AI in Development",
    category: "AI",
    level: "Intermediate",
    duration: "10 weeks",
    image: "/images/courses/course-ai-development.png",
    imageBg: "from-[#DBEAFE] via-[#EDE9FE] to-[#EFF6FF]",
    description:
      "Integrate AI into your development workflow — code generation, debugging, and intelligent tooling."
  },
  {
    slug: "ai-in-design",
    title: "AI in Design",
    category: "AI",
    level: "Intermediate",
    duration: "8 weeks",
    image: "/images/courses/course-ai-design.png",
    imageBg: "from-[#FCE7F3] via-[#EDE9FE] to-[#FDF2F8]",
    description:
      "Use AI to accelerate your design process — from ideation and mood boards to production assets."
  },
  {
    slug: "ai-influencer-social-media-management",
    title: "AI Influencer and Social Media Management",
    category: "AI",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-ai-influencer.png",
    imageBg: "from-[#EDE9FE] via-[#FCE7F3] to-[#FFEDD5]",
    description:
      "Leverage AI to grow your personal brand, create content at scale, and manage social channels."
  },
  // Cybersecurity & Data
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    category: "Cybersecurity",
    level: "Intermediate",
    duration: "10 weeks",
    image: "/images/courses/course-cybersecurity.png",
    imageBg: "from-[#EDE9FE] via-[#F5F3FF] to-[#E0E7FF]",
    description:
      "Protect systems and data with ethical hacking, network security, and incident response skills."
  },
  {
    slug: "data-analysis",
    title: "Data Analysis",
    category: "Data",
    level: "Beginner",
    duration: "10 weeks",
    image: "/images/courses/course-data-analysis.png",
    imageBg: "from-[#CFFAFE] via-[#ECFEFF] to-[#EDE9FE]",
    description:
      "Turn raw data into actionable insights using spreadsheets, SQL, and visualisation tools."
  },
  // Management & Operations
  {
    slug: "project-management",
    title: "Project Management",
    category: "Management",
    level: "Intermediate",
    duration: "8 weeks",
    image: "/images/courses/course-project-management.png",
    imageBg: "from-[#E0E7FF] via-[#EDE9FE] to-[#ECFDF5]",
    description:
      "Lead projects from kickoff to delivery — agile methods, stakeholder management, and team coordination."
  },
  {
    slug: "human-resource",
    title: "Human Resource",
    category: "Management",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-human-resource.png",
    imageBg: "from-[#D1FAE5] via-[#E0E7FF] to-[#F5F3FF]",
    description:
      "Build HR fundamentals — recruitment, onboarding, employee relations, and people operations."
  },
  {
    slug: "virtual-assistance",
    title: "Virtual Assistance",
    category: "Management",
    level: "Beginner",
    duration: "6 weeks",
    image: "/images/courses/course-virtual-assistance.png",
    imageBg: "from-[#DBEAFE] via-[#D1FAE5] to-[#F5F3FF]",
    description:
      "Become a skilled virtual assistant — client management, scheduling, tools, and remote workflows."
  },
  // Marketing & Content
  {
    slug: "social-media-management",
    title: "Social Media Management",
    category: "Marketing",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-digital-marketing.png",
    imageBg: "from-[#FFEDD5] via-[#FFF7ED] to-[#FCE7F3]",
    description:
      "Grow and manage brand presence across platforms with strategy, content calendars, and analytics."
  },
  {
    slug: "content-creation",
    title: "Content Creation",
    category: "Marketing",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-content-creation.png",
    imageBg: "from-[#FFEDD5] via-[#FCE7F3] to-[#FFF7ED]",
    description:
      "Create engaging multimedia content for social media, blogs, and digital campaigns that convert."
  },
  {
    slug: "content-writing",
    title: "Content Writing",
    category: "Marketing",
    level: "Beginner",
    duration: "6 weeks",
    image: "/images/courses/course-content-writing.png",
    imageBg: "from-[#FFEDD5] via-[#EDE9FE] to-[#FFF7ED]",
    description:
      "Write compelling articles, blog posts, and web copy that ranks, engages, and drives action."
  },
  {
    slug: "copywriting",
    title: "Copywriting",
    category: "Marketing",
    level: "Intermediate",
    duration: "8 weeks",
    image: "/images/courses/course-copywriting.png",
    imageBg: "from-[#FFEDD5] via-[#FEE2E2] to-[#FCE7F3]",
    description:
      "Craft persuasive copy for ads, landing pages, emails, and sales funnels that drive conversions."
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    category: "Marketing",
    level: "Intermediate",
    duration: "10 weeks",
    image: "/images/courses/course-video-editing.png",
    imageBg: "from-[#FEE2E2] via-[#FCE7F3] to-[#EDE9FE]",
    description:
      "Edit professional videos for YouTube, social media, and marketing with industry-standard tools."
  },
  {
    slug: "faceless-youtube-automation",
    title: "Faceless YouTube and Automation",
    category: "Marketing",
    level: "Beginner",
    duration: "8 weeks",
    image: "/images/courses/course-faceless-youtube.png",
    imageBg: "from-[#FEE2E2] via-[#DBEAFE] to-[#FFEDD5]",
    description:
      "Build and automate faceless YouTube channels — scripting, editing pipelines, and growth strategies."
  }
];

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
                        src={course.image}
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
