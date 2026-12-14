"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CourseCard from "@/components/ui/CourseCard";
import { CATEGORIES, COURSES, filterCourses, LEVELS } from "@/lib/courses";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const COURSES_PER_PAGE = 9;

function Chip({ active, onClick, children, tone = "brand" }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-[background-color,color,box-shadow,border-color] duration-300 ${
        active
          ? tone === "brand"
            ? "bg-brand text-white shadow-[0_10px_24px_-10px_var(--brand-glow)]"
            : "bg-ink text-bg"
          : "glass-soft text-muted hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLevel, setActiveLevel] = useState("All");
  const [visibleCount, setVisibleCount] = useState(COURSES_PER_PAGE);
  const gridRef = useRef(null);
  const inputRef = useRef(null);
  const prevCount = useRef(0);

  const filterKey = `${activeCategory}|${activeLevel}|${search}`;
  const filteredCourses = useMemo(
    () => filterCourses(COURSES, search, activeCategory, activeLevel),
    [search, activeCategory, activeLevel]
  );
  const displayedCourses = filteredCourses.slice(0, visibleCount);
  const hasMore = visibleCount < filteredCourses.length;
  const remainingCount = filteredCourses.length - visibleCount;
  const filtersActive = search !== "" || activeCategory !== "All" || activeLevel !== "All";

  const update = (fn) => {
    fn();
    prevCount.current = 0;
    setVisibleCount(COURSES_PER_PAGE);
  };

  const clearAll = () =>
    update(() => {
      setSearch("");
      setActiveCategory("All");
      setActiveLevel("All");
    });

  // "/" focuses search, like most product UIs.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Cards that just appeared (new filter, or "load more") rise in with a stagger.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray("[data-course]", gridRef.current).slice(prevCount.current);
        if (cards.length) {
          gsap.fromTo(
            cards,
            { y: 40, autoAlpha: 0, rotateX: -12, transformPerspective: 900 },
            { y: 0, autoAlpha: 1, rotateX: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity,visibility" }
          );
        }
      });
      prevCount.current = displayedCourses.length;
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [filterKey, visibleCount], revertOnUpdate: false }
  );

  return (
    <main>
      <PageHero
        image="/images/heroes/courses.webp"
        imagePosition="50% 45%"
        eyebrow="Live Cohorts"
        title={
          <>
            Every course is <span className="text-brand">live and taught.</span>
          </>
        }
        description="Find the cohort built for where you are and where you want to go."
      />

      <section className="container-x pb-24 pt-12 md:pb-32" aria-label="Course listings">
        {/* Search & filters */}
        <div className="glass-strong relative z-10 rounded-[28px] p-3 md:p-4">
          <div className="flex items-center gap-3">
            <label htmlFor="course-search" className="sr-only">
              Search courses
            </label>
            <div className="group relative flex-1">
              <Search
                aria-hidden="true"
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-subtle transition-colors group-focus-within:text-brand"
              />
              <input
                ref={inputRef}
                id="course-search"
                type="search"
                value={search}
                onChange={(e) => update(() => setSearch(e.target.value))}
                placeholder="Search courses..."
                autoComplete="off"
                className="field h-12 w-full pl-11 pr-12"
              />
              {search ? (
                <button
                  type="button"
                  onClick={() => update(() => setSearch(""))}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-brand-soft hover:text-brand"
                >
                  <X aria-hidden="true" size={16} />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-line px-2 py-0.5 font-mono text-xs text-subtle sm:block">
                  /
                </kbd>
              )}
            </div>
            <span className="hidden items-center gap-2 whitespace-nowrap px-2 font-mono text-xs uppercase tracking-[0.14em] text-subtle md:flex">
              <SlidersHorizontal aria-hidden="true" size={14} />
              {filteredCourses.length} result{filteredCourses.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="no-scrollbar -mx-3 mt-3 flex gap-2 overflow-x-auto px-3 md:-mx-4 md:px-4" role="group" aria-label="Filter by category">
            {CATEGORIES.map((category) => (
              <Chip
                key={category}
                active={activeCategory === category}
                onClick={() => update(() => setActiveCategory(category))}
              >
                {category}
              </Chip>
            ))}
          </div>
          <div className="no-scrollbar -mx-3 mt-2 flex gap-2 overflow-x-auto px-3 md:-mx-4 md:px-4" role="group" aria-label="Filter by level">
            {LEVELS.map((level) => (
              <Chip key={level} tone="ink" active={activeLevel === level} onClick={() => update(() => setActiveLevel(level))}>
                {level}
              </Chip>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-subtle" aria-live="polite">
          {filteredCourses.length > 0
            ? `Showing ${Math.min(visibleCount, filteredCourses.length)} of ${filteredCourses.length} course${
                filteredCourses.length !== 1 ? "s" : ""
              }`
            : "No courses match these filters."}
        </p>

        <div ref={gridRef}>
          {filteredCourses.length > 0 ? (
            <>
              <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {displayedCourses.map((course, index) => (
                  <li key={course.slug} data-course>
                    <CourseCard course={course} index={index} headingLevel="h2" priority={index < 3} />
                  </li>
                ))}
              </ul>

              {hasMore ? (
                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((count) => Math.min(count + COURSES_PER_PAGE, filteredCourses.length))}
                    className="btn btn-glass"
                  >
                    Load more courses
                    <span className="text-subtle">({remainingCount} remaining)</span>
                  </button>
                </div>
              ) : null}
            </>
          ) : (
            <div className="glass mt-6 rounded-[28px] border-dashed px-6 py-16 text-center">
              <p className="font-display text-2xl font-semibold text-ink">No courses found</p>
              <p className="mt-2 text-muted">Try adjusting your search or filters to find what you&apos;re looking for.</p>
              <button type="button" onClick={clearAll} className="btn btn-primary mt-6">
                Clear all filters
              </button>
            </div>
          )}
          {filtersActive && filteredCourses.length > 0 ? (
            <div className="mt-6 flex justify-center">
              <button type="button" onClick={clearAll} className="text-sm font-medium text-muted underline-offset-4 hover:text-brand hover:underline">
                Clear all filters
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
