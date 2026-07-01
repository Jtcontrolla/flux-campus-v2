"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "modules", label: "Modules" },
  { id: "careers", label: "Careers" },
  { id: "mentors", label: "Mentors" }
];

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

export default function CourseDetailNav() {
  const [activeId, setActiveId] = useState("overview");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  return (
    <nav
      aria-label="Course sections"
      className="sticky top-[72px] z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-[1280px] gap-1 overflow-x-auto px-4 md:gap-2 md:px-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`shrink-0 border-b-2 px-4 py-4 text-sm font-medium transition-colors ${focusClasses} ${
                isActive
                  ? "border-[#8B5CF6] text-[#111111]"
                  : "border-transparent text-[#6B7280] hover:text-[#111111]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
