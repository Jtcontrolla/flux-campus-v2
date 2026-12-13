"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CourseCard from "@/components/ui/CourseCard";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { COURSES, getCourseBySlug } from "@/lib/courses";

// Featured cohorts on the homepage (same slugs the previous design linked to).
const FEATURED_SLUGS = [
  "web-development",
  "ui-ux-design",
  "ai-and-automation",
  "social-media-management",
  "cybersecurity",
  "product-design"
];

const featured = FEATURED_SLUGS.map(getCourseBySlug).filter(Boolean);

export default function FeaturedCourses() {
  const root = useRef(null);
  const pinRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  useReveal(root);

  // Desktop: the section pins and the course rail travels horizontally with
  // scroll (scrubbed, so it runs backwards when scrolling up). Elsewhere the
  // rail is a native swipe/scroll-snap carousel.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const q = gsap.utils.selector(root);
        const track = trackRef.current;
        const viewport = viewportRef.current;
        viewport.style.overflow = "visible";
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1
          }
        });
        gsap.fromTo(
          q("[data-rail-progress]"),
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: pinRef.current, start: "top top", end: () => `+=${distance()}`, scrub: true } }
        );
        q("[data-rail-card]").forEach((card) => {
          gsap.fromTo(
            card,
            { rotateY: -18, z: -120, autoAlpha: 0.4 },
            {
              rotateY: 0,
              z: 0,
              autoAlpha: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left 105%",
                end: "left 65%",
                scrub: true
              }
            }
          );
        });
        return () => {
          viewport.style.overflow = "";
        };
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative" aria-labelledby="featured-courses-title">
      <div ref={pinRef} className="flex min-h-[100svh] flex-col justify-center overflow-hidden py-20 lg:py-0">
        <div className="container-x flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow" data-anim="fade-up">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
              Featured Courses
            </p>
            <h2
              id="featured-courses-title"
              className="mt-5 font-display text-[2.1rem] font-bold leading-[1.04] text-ink sm:text-5xl md:text-[3.4rem]"
              data-anim="lines"
            >
              Live cohorts in <span className="text-brand">in-demand skills</span>
            </h2>
            <p className="mt-4 text-lg text-muted" data-anim="fade-up" data-delay="0.1">
              Curated by industry practitioner, taught live.
            </p>
          </div>
          <Link href="/courses" className="btn btn-glass self-start sm:self-auto" data-anim="fade-up">
            See all courses
            <span className="btn-orb">
              <ArrowRight aria-hidden="true" size={15} />
            </span>
          </Link>
        </div>

        <div
          ref={viewportRef}
          className="no-scrollbar mt-10 snap-x snap-mandatory overflow-x-auto overscroll-x-contain lg:mt-12"
          tabIndex={0}
          role="region"
          aria-label="Featured courses — scroll horizontally"
        >
          <ul
            ref={trackRef}
            className="flex w-max gap-5 px-5 pb-4 [perspective:1600px] md:px-8 lg:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] lg:pr-[20vw]"
          >
            {featured.map((course, i) => (
              <li key={course.slug} data-rail-card className="w-[82vw] max-w-[380px] shrink-0 snap-start sm:w-[360px]">
                <CourseCard course={course} index={i} />
              </li>
            ))}
            <li data-rail-card className="w-[82vw] max-w-[380px] shrink-0 snap-start sm:w-[360px]">
              <Link
                href="/courses"
                className="group flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] bg-brand p-8 text-white"
              >
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-white/70">Full catalogue</span>
                <span>
                  <span className="block font-display text-5xl font-bold leading-none">{COURSES.length}</span>
                  <span className="mt-3 block font-display text-2xl font-semibold">live cohorts across AI, design, development, data and more.</span>
                </span>
                <span className="inline-flex items-center gap-3 text-base font-semibold">
                  See all courses
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </span>
                </span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="container-x mt-6 hidden lg:block" aria-hidden="true">
          <div className="h-[3px] overflow-hidden rounded-full bg-line">
            <div data-rail-progress className="h-full origin-left rounded-full bg-brand" />
          </div>
        </div>
      </div>
    </section>
  );
}
