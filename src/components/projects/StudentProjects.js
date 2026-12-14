"use client";

/* eslint-disable @next/next/no-img-element -- project images are served from Unsplash's CDN */

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import PageHero from "@/components/ui/PageHero";
import { CATEGORIES, PROJECTS_DATA } from "@/app/student-projects/projectdata";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export default function StudentProjects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const gridRef = useRef(null);
  const filtered = activeCategory === "All" ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          gsap.utils.toArray("[data-project]", gridRef.current),
          { y: 50, autoAlpha: 0, rotateY: -14, transformPerspective: 1000 },
          { y: 0, autoAlpha: 1, rotateY: 0, duration: 0.8, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity,visibility" }
        );
      });
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [activeCategory], revertOnUpdate: true }
  );

  return (
    <main className="overflow-x-clip pb-24">
      <PageHero
        image="/images/heroes/projects.webp"
        imagePosition="50% 50%"
        eyebrow="Student Projects"
        title={
          <>
            The work our students <span className="text-brand">ship</span>.
          </>
        }
        description="Case studies, products and portfolios from recent cohorts."
      />

      <div className="container-x mt-12">
        <div className="no-scrollbar flex gap-2 overflow-x-auto py-1" role="group" aria-label="Filter by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                activeCategory === category ? "bg-brand text-white" : "glass-soft text-muted hover:text-ink"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <section ref={gridRef} className="mt-8" aria-label="Projects">
          {filtered.length ? (
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <li key={project.id} data-project>
                  <TiltCard as="article" max={6} className="glass sheen flex h-full flex-col overflow-hidden rounded-[28px] p-2.5">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-surface-2">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-1000 group-hover/tilt:scale-105"
                      />
                      <span className="glass-strong absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink">
                        {project.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4 pt-5">
                      <h2 className="font-display text-xl font-bold leading-snug text-ink">{project.title}</h2>
                      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <li key={tag} className="rounded-md border border-line px-2.5 py-1 text-[11px] font-medium text-muted">
                            {tag}
                          </li>
                        ))}
                        {project.tags.length > 3 ? (
                          <li className="rounded-md px-2 py-1 text-[11px] font-medium text-subtle">+{project.tags.length - 3}</li>
                        ) : null}
                      </ul>
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                        <p className="text-xs text-subtle">
                          by {project.author} — <span className="font-semibold text-brand">{project.category}</span>
                        </p>
                        <Link
                          href={`/student-projects/${project.id}`}
                          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-brand after:absolute after:inset-0 after:content-['']"
                          aria-label={`View details: ${project.title}`}
                        >
                          View Details
                          <ArrowUpRight aria-hidden="true" size={15} />
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                </li>
              ))}
            </ul>
          ) : (
            <p className="glass rounded-[26px] py-16 text-center text-muted">No projects in this category yet.</p>
          )}
        </section>
      </div>
    </main>
  );
}
