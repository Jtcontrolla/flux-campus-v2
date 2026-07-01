"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Calendar,
  User,
  ArrowRight,
  BookOpen,
  Clock,
  ChevronRight,
} from "lucide-react";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Sample Categories
  const categories = ["All", "Tech", "Design", "Career", "Campus Life"];

  // Sample Blog Data matching the Flux Campus brand vibe
  const blogPosts = [
    {
      id: 1,
      title: "Mastering Next.js 14: The Ultimate Guide for Frontend Developers",
      excerpt:
        "Dive deep into Server Components, App Router, and optimization techniques that will make your Flux Campus projects fly.",
      category: "Tech",
      date: "June 20, 2026",
      author: "Flux Team",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      title: "5 Golden Rules of UI/UX that Every Developer Should Know",
      excerpt:
        "Good frontend is nothing without a great user experience. Learn how to balance clean code with intuitive visual hierarchy.",
      category: "Design",
      date: "June 18, 2026",
      author: "Sachin",
      readTime: "4 min read",
      image:
        "https://images.unsplash.com/photo-1541462608141-ad4979e408c9?w=800&auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      title: "How to Ace Your First Tech Interview: Tips from Alumni",
      excerpt:
        "Landing a job opportunity requires more than just technical skills. Here is a breakdown of behavioral and live-coding prep.",
      category: "Career",
      date: "June 15, 2026",
      author: "Placement Cell",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1521737711867-e3b90473bd58?w=800&auto=format&fit=crop&q=80",
    },
  ];

  // Filtering Logic
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* --- HERO SECTION --- */}
      <section className="relative bg-slate-900 text-white overflow-hidden py-20 px-6 sm:px-8 lg:px-16">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-4"
          >
            <BookOpen className="w-3.5 h-3.5" /> Flux Campus Insights
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-6"
          >
            Stay Ahead With Our Blog
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto mb-10"
          >
            Explore tutorials, career roadmaps, and trends curated carefully by
            the Flux Campus team.
          </motion.p>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-md mx-auto relative"
          >
            <input
              type="text"
              placeholder="Search articles, topics or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-full px-6 py-3.5 pl-12 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
            />
            <Search className="absolute left-4 top-4 text-slate-400 w-5 h-5" />
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filters */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition whitespace-nowrap ${
                activeCategory === category
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col group"
              >
                {/* Blog Cover Image */}
                <div className="h-52 w-full overflow-hidden relative bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-4 left-4 bg-sky-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {post.category}
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Metadata */}
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-snug mb-3 group-hover:text-sky-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Description Excerpt */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>

                  {/* Footer Author & Action */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-bold text-xs uppercase">
                        {post.author[0]}
                      </div>
                      <span className="text-xs font-medium text-slate-700">
                        {post.author}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-sm font-semibold text-sky-600 group-hover:text-sky-700 transition-colors cursor-pointer">
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-500 text-base">
              No articles found matching your query.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
