"use client";

import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "modules", label: "Modules" },
  { id: "careers", label: "Careers" },
  { id: "mentors", label: "Mentors" }
];

export default function CourseDetailNav() {
  const [activeId, setActiveId] = useState("overview");
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const listRef = useRef(null);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Sliding indicator under the active tab.
  useEffect(() => {
    const measure = () => {
      const btn = listRef.current?.querySelector(`[data-id="${activeId}"]`);
      if (btn) setPill({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeId]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    setActiveId(id);
  };

  return (
    <nav aria-label="Course sections" className="sticky top-[88px] z-30 md:top-[96px]">
      <div className="container-x">
        <div
          ref={listRef}
          className="glass-strong no-scrollbar relative mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 top-1.5 rounded-full bg-brand transition-[left,width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ left: pill.left, width: pill.width }}
          />
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <button
                key={item.id}
                data-id={item.id}
                type="button"
                aria-current={active ? "true" : undefined}
                onClick={() => scrollTo(item.id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  active ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
