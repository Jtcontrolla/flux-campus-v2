"use client";

import { useEffect, useRef, useState } from "react";
import PageHero from "@/components/ui/PageHero";
import { FLUX_JOB_DATA } from "@/data/siteData";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { CONTACT_EMAIL } from "@/lib/site";
import { FluxJobCard } from "./FluxJobCard";

const applyHref = (job) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Application: ${job.title} (${job.type})`)}&body=${encodeURIComponent(
    `Hello Flux team,\n\nI'd like to apply for the ${job.title} role at ${job.type}.\n\nName:\nPortfolio / LinkedIn:\nWhy I'm a good fit:\n`
  )}`;

export default function FluxOpportunitesPage() {
  const [visibleCount, setVisibleCount] = useState(9);
  const [now, setNow] = useState(null);
  const gridRef = useRef(null);
  const shown = useRef(0);

  // "Posted N days ago" depends on the visitor's clock, so it renders after mount.
  useEffect(() => {
    const t = setTimeout(() => setNow(Date.now()), 0);
    return () => clearTimeout(t);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const fresh = gsap.utils.toArray("[data-job]", gridRef.current).slice(shown.current);
        gsap.fromTo(
          fresh,
          { y: 40, autoAlpha: 0, rotateX: -10, transformPerspective: 900 },
          { y: 0, autoAlpha: 1, rotateX: 0, duration: 0.7, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity,visibility" }
        );
      });
      shown.current = Math.min(visibleCount, FLUX_JOB_DATA.length);
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [visibleCount], revertOnUpdate: false }
  );

  return (
    <main className="overflow-x-clip pb-24">
      <PageHero
        image="/images/heroes/flux-jobs.webp"
        imagePosition="50% 50%"
        eyebrow="Inside Flux"
        title={
          <>
            Build the future with <span className="text-brand">us</span>.
          </>
        }
        description="Roles inside the Flux Creative Technologies ecosystem — for talented people who want to build, teach and ship."
      />

      <section ref={gridRef} className="container-x mt-14" aria-label="Open roles">
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FLUX_JOB_DATA.slice(0, visibleCount).map((job) => (
            <li key={job.id} data-job>
              <FluxJobCard
                type={job.type}
                title={job.title}
                description={job.description}
                location={job.location || "Remote"}
                postedAt={job.postedAt || "2026-06-24"}
                applyHref={applyHref(job)}
                now={now}
              />
            </li>
          ))}
        </ul>
        {visibleCount < FLUX_JOB_DATA.length ? (
          <div className="mt-14 flex justify-center">
            <button type="button" onClick={() => setVisibleCount((c) => Math.min(c + 6, FLUX_JOB_DATA.length))} className="btn btn-glass">
              Load More Positions
            </button>
          </div>
        ) : null}
      </section>
    </main>
  );
}
