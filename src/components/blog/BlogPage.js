"use client";

/* eslint-disable @next/next/no-img-element -- article images come from Unsplash's CDN, already sized via URL params */

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import PageHero from "@/components/ui/PageHero";
import { BLOG_CATEGORIES, BLOG_POSTS, FEATURED_POST_ID } from "@/data/blogData";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const ITEMS_PER_PAGE = 6;

export default function BlogPage() {
  const root = useRef(null);
  const gridRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  useReveal(root);

  const featured = BLOG_POSTS.find((p) => p.id === FEATURED_POST_ID);
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return BLOG_POSTS.filter(
      (b) => (activeCategory === "All" || b.category === activeCategory) && (b.title.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q))
    );
  }, [activeCategory, searchQuery]);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const chunk = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Each new page / filter deals its cards in.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          gsap.utils.toArray("[data-post]", gridRef.current),
          { y: 40, autoAlpha: 0, rotate: (i) => (i % 2 ? 2 : -2) },
          { y: 0, autoAlpha: 1, rotate: 0, duration: 0.7, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity,visibility" }
        );
      });
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [currentPage, activeCategory, searchQuery], revertOnUpdate: true }
  );

  const goTo = (page) => {
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  };

  return (
    <main className="overflow-x-clip">
      <PageHero
        image="/images/heroes/blog.webp"
        imagePosition="50% 60%"
        eyebrow="Blog"
        title={
          <>
            Insights for the <span className="text-brand">AI era</span>
          </>
        }
      />

      <div ref={root}>
        {/* Featured */}
        <section className="container-x mt-12" aria-label="Featured article">
          <TiltCard max={3} className="glass-strong sheen edge-glow relative overflow-hidden rounded-[32px] p-3" data-anim="scale">
            <div className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
                <Image
                  src="/images/head.png"
                  alt="Featured AI Graphical Model"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover transition-transform duration-1000 group-hover/tilt:scale-105"
                />
              </div>
              <div className="p-4 md:p-6">
                <span className="glass-soft rounded-full px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink">Featured • AI</span>
                <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-ink md:text-4xl">How to learn AI in 2026</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted">
                  An honest playbook for ambitious learners looking to master neural networks and LLMs from scratch.
                </p>
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-7 after:absolute after:inset-0 after:content-['']"
                >
                  Read article
                  <span className="btn-orb">
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </span>
                </a>
              </div>
            </div>
          </TiltCard>
        </section>

        {/* Filters */}
        <nav className="container-x mt-14 flex flex-col-reverse items-stretch justify-between gap-4 md:flex-row md:items-center" aria-label="Filter articles" data-anim="fade-up">
          <div className="relative w-full md:w-[340px]">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <Search aria-hidden="true" size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-subtle" />
            <input
              id="blog-search"
              type="search"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="field h-12 rounded-full pl-11 pr-11"
            />
            {searchQuery ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-brand"
              >
                <X aria-hidden="true" size={16} />
              </button>
            ) : null}
          </div>
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
            {BLOG_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveCategory(category);
                    setCurrentPage(1);
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active ? "bg-brand text-white" : "glass-soft text-muted hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Grid */}
        <section ref={gridRef} className="container-x scroll-mt-32 pb-24 pt-8" aria-label="Articles">
          {chunk.length ? (
            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {chunk.map((blog) => (
                <li key={blog.id} data-post>
                  <TiltCard as="article" max={5} className="glass relative flex h-full flex-col overflow-hidden rounded-[28px] p-2.5">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-surface-2">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-1000 group-hover/tilt:scale-105"
                      />
                      <span className="glass-strong absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink">
                        {blog.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4 pt-5">
                      <h3 className="line-clamp-2 font-display text-lg font-bold leading-snug text-ink">{blog.title}</h3>
                      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{blog.desc}</p>
                      <a
                        href={blog.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-glass mt-5 w-full after:absolute after:inset-0 after:content-['']"
                      >
                        Read Full Article
                        <ArrowUpRight aria-hidden="true" size={15} />
                      </a>
                    </div>
                  </TiltCard>
                </li>
              ))}
            </ul>
          ) : (
            <div className="glass flex flex-col items-center rounded-[28px] px-6 py-20 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Search aria-hidden="true" size={20} />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">No articles found</h3>
              <p className="mt-1 max-w-sm text-muted">Try adjusting your search or filter to find what you&apos;re looking for.</p>
            </div>
          )}

          {totalPages > 1 ? (
            <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button type="button" onClick={() => goTo(Math.max(currentPage - 1, 1))} disabled={currentPage === 1} className="btn btn-glass w-full disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto">
                <ArrowLeft aria-hidden="true" size={16} />
                Previous
              </button>
              <span className="glass-soft rounded-full px-4 py-2 text-sm text-muted" aria-live="polite">
                Page <span className="font-bold text-brand">{currentPage}</span> of {totalPages}
              </span>
              <button
                type="button"
                onClick={() => goTo(Math.min(currentPage + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
              >
                Load More
                <ArrowRight aria-hidden="true" size={16} />
              </button>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
