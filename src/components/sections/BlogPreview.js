"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const POSTS = [
  {
    slug: "ai-era-skills",
    title: "The skills that matter most in the AI era",
    category: "AI",
    date: "Mar 12, 2026",
    image: "/images/homepage/homepage-blog-ai.png",
    categoryStyle: "bg-[#EDE9FE] text-[#7C3AED]"
  },
  {
    slug: "design-systems-guide",
    title: "How to build a design system from scratch",
    category: "Design",
    date: "Mar 8, 2026",
    image: "/images/homepage/homepage-blog-design.png",
    categoryStyle: "bg-[#FCE7F3] text-[#DB2777]"
  },
  {
    slug: "career-switch-tech",
    title: "Switching careers into tech: a practical guide",
    category: "Career",
    date: "Feb 28, 2026",
    image: "/images/homepage/homepage-blog-career.png",
    categoryStyle: "bg-[#D1FAE5] text-[#059669]"
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function BlogPreview() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] md:text-sm">
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                From the Blog
              </span>
            </p>
            Insights for the{" "}
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              AI era
            </span>
          </motion.h2>

          <Link
              href="/certification"
              className={`mt-8 inline-flex h-11 items-center justify-center rounded-full border border-[#E6E7EF]  px-6 text-sm font-semibold shadow-sm transition duration-300 hover:border-[#8B5CF6] hover:text-[#8B5CF6] ${focusClasses}`}
            >
              Read Blogs
            </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 md:mt-12">
          {POSTS.map((post, index) => (
            <motion.article
              key={post.slug}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white shadow-[0_4px_24px_rgba(17,17,17,0.04)] transition-shadow hover:shadow-[0_12px_40px_rgba(17,17,17,0.08)]"
            >
              <div className="relative h-[160px] overflow-hidden sm:h-[180px]">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${post.categoryStyle}`}
                  >
                    {post.category}
                  </span>
                  <time className="text-xs text-[#9CA3AF]" dateTime={post.date}>
                    {post.date}
                  </time>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-[#111111] md:text-lg">
                  {post.title}
                </h3>
                <Link
                  href={`/blog/${post.slug}`}
                  className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold bg-linear-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent transition-colors hover:text-[#8B5CF6] ${focusClasses}`}
                >
                  Read more
                  <ArrowRight
                    aria-hidden="true"
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
