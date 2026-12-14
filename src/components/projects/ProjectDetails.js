"use client";

/* eslint-disable @next/next/no-img-element -- slideshow images are served from Unsplash's CDN */

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Briefcase, Calendar, ChevronLeft, ChevronRight, Code, ExternalLink, User } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";
import HeroFrame from "@/components/ui/HeroFrame";

export default function ProjectDetails({ project }) {
  const root = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  useReveal(root);
  const slides = project.slideshow || [];
  const count = slides.length;
  const go = (i) => setCurrentSlide((i + count) % count);
  const repo = project.repo?.trim();
  const live = (project.livelink || project.live || "").trim();

  return (
    <main ref={root} className="overflow-x-clip pb-24">
      <HeroFrame
        image={slides[0] || project.image}
        remote
        className="flex min-h-[500px] items-end md:min-h-[580px]"
        innerClassName="w-full"
      >
      <div className="container-x pb-10 pt-28 md:pb-14">
        <div data-hero data-anim="fade" data-start="top bottom">
          <Link href="/student-projects" className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-brand">
            <ArrowLeft aria-hidden="true" size={16} className="transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </Link>
        </div>
        <h1 className="mt-6 max-w-4xl font-display text-[2.4rem] font-bold leading-[1.02] text-white sm:text-6xl" data-hero data-anim="lines" data-start="top bottom">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-white/75" data-hero data-anim="fade-up" data-delay="0.2" data-start="top bottom">
          {project.description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" data-hero data-anim="fade-up" data-delay="0.3" data-start="top bottom">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              {tag}
            </li>
          ))}
        </ul>
        {repo || live ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {repo ? (
              <a href={repo} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
                <Code aria-hidden="true" size={16} />
                View Code
              </a>
            ) : null}
            {live ? (
              <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <ExternalLink aria-hidden="true" size={16} />
                Live Demo
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
      </HeroFrame>

      <div className="container-x">
        {count ? (
          <section className="mt-12" aria-roledescription="carousel" aria-label={`${project.title} screenshots`} data-anim="mask">
            <div className="glass-strong relative overflow-hidden rounded-[32px] p-2.5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] bg-ink">
                {slides.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    aria-hidden={idx !== currentSlide}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className={`absolute inset-0 h-full w-full select-none object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      idx === currentSlide ? "scale-100 opacity-100" : "scale-105 opacity-0"
                    }`}
                  />
                ))}
                {count > 1 ? (
                  <>
                    <button type="button" onClick={() => go(currentSlide - 1)} aria-label="Previous screenshot" className="glass-strong absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink">
                      <ChevronLeft aria-hidden="true" size={22} />
                    </button>
                    <button type="button" onClick={() => go(currentSlide + 1)} aria-label="Next screenshot" className="glass-strong absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink">
                      <ChevronRight aria-hidden="true" size={22} />
                    </button>
                    <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
                      {slides.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setCurrentSlide(idx)}
                          aria-label={`Show screenshot ${idx + 1}`}
                          aria-current={idx === currentSlide}
                          className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentSlide ? "w-7 bg-white" : "w-2.5 bg-white/55"}`}
                        />
                      ))}
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <section data-anim="fade-up">
              <h2 className="font-display text-2xl font-bold text-ink">About the Project</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-muted">{project.about}</p>
            </section>
            <section data-anim="fade-up">
              <h2 className="font-display text-2xl font-bold text-ink">Technologies Used</h2>
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {project.tags.map((tag) => (
                  <li key={tag} className="glass-soft flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-ink">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />
                    {tag}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <aside data-anim="slide-right">
            <div className="glass-strong rounded-[26px] p-6 lg:sticky lg:top-32">
              <h3 className="font-display text-lg font-bold text-ink">Project Details</h3>
              <dl className="mt-4 text-sm">
                {[
                  { icon: User, label: "Student Name", value: project.name },
                  { icon: Calendar, label: "Year", value: project.year },
                  { icon: Briefcase, label: "Role", value: project.role }
                ].map(({ icon: Icon, label, value }, i, arr) => (
                  <div key={label} className={`flex items-center justify-between gap-4 py-3 ${i < arr.length - 1 ? "border-b border-line" : ""}`}>
                    <dt className="flex items-center gap-2 text-subtle">
                      <Icon aria-hidden="true" size={16} />
                      {label}
                    </dt>
                    <dd className="font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
