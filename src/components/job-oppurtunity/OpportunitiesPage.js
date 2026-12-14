"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { JOB_DATA } from "@/data/siteData";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { JobCard } from "./JobCard";

const FILTERS = ["All", "Full-time", "Internship", "Contract"];
const ITEMS_PER_PAGE = 6;

export default function OpportunitesPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef(null);

  const filteredJobs = activeFilter === "All" ? JOB_DATA : JOB_DATA.filter((job) => job.type === activeFilter);
  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);
  const paginatedJobs = filteredJobs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          gsap.utils.toArray("[data-job]", gridRef.current),
          { y: 36, autoAlpha: 0, scale: 0.96 },
          { y: 0, autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity,visibility" }
        );
      });
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [activeFilter, currentPage], revertOnUpdate: true }
  );

  const changePage = (n) => {
    setCurrentPage(n);
    gridRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  };

  return (
    <main className="overflow-x-clip pb-24">
      <PageHero
        image="/images/heroes/jobs.webp"
        imagePosition="50% 50%"
        eyebrow="Opportunities"
        title={
          <>
            Real <span className="text-brand">opportunities</span> for ambitious learners.
          </>
        }
        description="Curated global, remote and internship roles."
      />

      <div className="container-x mt-12">
        <div className="no-scrollbar flex gap-2 overflow-x-auto py-1" role="group" aria-label="Filter by job type">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={activeFilter === f}
              onClick={() => {
                setActiveFilter(f);
                setCurrentPage(1);
              }}
              className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                activeFilter === f ? "bg-brand text-white" : "glass-soft text-muted hover:text-ink"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <section ref={gridRef} className="mt-8 min-h-[480px] scroll-mt-32" aria-label="Open roles">
          {paginatedJobs.length ? (
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginatedJobs.map((job) => (
                <li key={job.id} data-job>
                  <JobCard title={job.title} company={job.company} type={job.type} location={job.location} url={job.url} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="glass rounded-[26px] py-16 text-center text-muted">No open roles found for &quot;{activeFilter}&quot;.</p>
          )}
        </section>

        {totalPages > 1 ? (
          <nav className="mt-14 flex items-center justify-center gap-2" aria-label="Pagination">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => changePage(currentPage - 1)}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft aria-hidden="true" size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-current={currentPage === n ? "page" : undefined}
                onClick={() => changePage(n)}
                className={`h-11 w-11 rounded-full text-sm font-semibold transition-colors ${currentPage === n ? "bg-brand text-white" : "glass text-ink hover:text-brand"}`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => changePage(currentPage + 1)}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowRight aria-hidden="true" size={16} />
            </button>
          </nav>
        ) : null}
      </div>
    </main>
  );
}
