"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import { BLOG_POST_IMAGES } from "@/lib/liveImages";

const POSTS = [
  { slug: "ai-era-skills", title: "The skills that matter most in the AI era", category: "AI", date: "Mar 12, 2026" },
  { slug: "design-systems-guide", title: "How to build a design system from scratch", category: "Design", date: "Mar 8, 2026" },
  {
    slug: "career-switch-tech",
    title: "Switching careers into tech: a practical guide",
    category: "Career",
    date: "Feb 28, 2026"
  }
];

export default function BlogPreview() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section ref={root} className="section-y">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow" data-anim="fade-up">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
              From the Blog
            </p>
            <h2 className="mt-5 font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl" data-anim="words">
              Insights for the <span className="text-brand">AI era</span>
            </h2>
          </div>
          <div data-anim="fade-up">
            <Link href="/blog" className="btn btn-glass">
              Read Blogs
              <span className="btn-orb">
                <ArrowRight aria-hidden="true" size={15} />
              </span>
            </Link>
          </div>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-anim="stagger">
          {POSTS.map((post, i) => (
            <li key={post.slug} className={i === 1 ? "lg:translate-y-10" : ""}>
              <TiltCard className="glass group/post relative h-full overflow-hidden rounded-[28px]">
                <div className="relative m-2 h-[210px] overflow-hidden rounded-[22px]">
                  <Image
                    src={BLOG_POST_IMAGES[post.slug]}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover/post:scale-105"
                  />
                  <span className="glass-strong absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-ink">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-col p-6 pt-4">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">{post.date}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-ink">{post.title}</h3>
                  <Link
                    href="/blog"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand after:absolute after:inset-0 after:content-['']"
                  >
                    Read more
                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      className="transition-transform duration-300 group-hover/post:-translate-y-0.5 group-hover/post:translate-x-0.5"
                    />
                  </Link>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
